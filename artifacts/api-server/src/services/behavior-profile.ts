// Pure functions over decision history — no DB/HTTP dependencies, so they're
// directly reusable by the Phase 3 AI assistant (in-process) without needing
// a second implementation of "what does this user's behavior look like."
// Ported from the client-side prototype's coach.ts, minus the baked-in
// bilingual strings — callers get stable codes and translate/template them.

import type { DecisionTag, ScenarioCategory } from "./scenario-content";

/**
 * Minimal shape these functions need — decoupled from the exact DB row type.
 * Callers must pass history ordered oldest-first (ascending createdAt); mood
 * and pattern detection use `.slice(-3)` to mean "most recent."
 */
export interface DecisionLike {
  scenarioId: string;
  category: ScenarioCategory;
  tags: string[];
  scoreDiff: number;
  createdAt: Date;
}

export interface BehaviorProfile {
  impulseRisk: number; // 0-100
  socialPressure: number; // 0-100
  goalCommitment: number; // 0-100
  savingDiscipline: number; // 0-100
  emotionalTrigger: "food" | "social" | "shopping" | "emotional" | "none";
  topCategory: ScenarioCategory | null;
}

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

export function computeBehaviorProfile(history: DecisionLike[]): BehaviorProfile {
  if (history.length === 0) {
    return {
      impulseRisk: 35,
      socialPressure: 40,
      goalCommitment: 50,
      savingDiscipline: 45,
      emotionalTrigger: "none",
      topCategory: null,
    };
  }

  const total = history.length;
  const has = (tag: DecisionTag) => history.filter((d) => d.tags.includes(tag)).length;

  const impulseCount = has("impulse");
  const restraintCount = has("restraint");
  const socialBad = history.filter((d) => d.tags.includes("social") && d.scoreDiff < 0).length;
  const socialTotal = has("social");
  const goalProtect = has("goal_protect");
  const goalRisk = has("goal_risk");
  const savingCount = has("saving");

  const impulseRisk = clamp(
    (impulseCount / total) * 100 + (impulseCount > restraintCount ? 10 : -10) + 30,
  );

  const socialPressure = clamp(socialTotal === 0 ? 35 : (socialBad / socialTotal) * 70 + 25);

  const goalCommitment = clamp(50 + (goalProtect - goalRisk) * 12);

  const savingDiscipline = clamp(35 + (savingCount + restraintCount) * 7 - impulseCount * 5);

  const tagToTrigger = (tags: string[]): BehaviorProfile["emotionalTrigger"] | null => {
    if (tags.includes("emotional")) return "emotional";
    if (tags.includes("food")) return "food";
    if (tags.includes("shopping")) return "shopping";
    if (tags.includes("social")) return "social";
    return null;
  };
  const negTriggers = history
    .filter((d) => d.scoreDiff < 0)
    .reduce<Record<string, number>>((acc, d) => {
      const trig = tagToTrigger(d.tags);
      if (trig) acc[trig] = (acc[trig] ?? 0) + 1;
      return acc;
    }, {});
  let emotionalTrigger: BehaviorProfile["emotionalTrigger"] = "none";
  let topTriggerCount = 0;
  for (const [trig, count] of Object.entries(negTriggers)) {
    if (count > topTriggerCount) {
      topTriggerCount = count;
      emotionalTrigger = trig as BehaviorProfile["emotionalTrigger"];
    }
  }

  const allCats = history.reduce<Record<string, number>>((acc, d) => {
    acc[d.category] = (acc[d.category] ?? 0) + 1;
    return acc;
  }, {});
  let topCategory: ScenarioCategory | null = null;
  let topCategoryCount = 0;
  for (const [cat, count] of Object.entries(allCats)) {
    if (count > topCategoryCount) {
      topCategoryCount = count;
      topCategory = cat as ScenarioCategory;
    }
  }

  return { impulseRisk, socialPressure, goalCommitment, savingDiscipline, emotionalTrigger, topCategory };
}

export type PatternSeverity = "good" | "watch" | "risk";

export interface DetectedPattern {
  id: "emotional-spending" | "social-pressure" | "fomo-spending" | "sub-leakage" | "goal-oriented";
  severity: PatternSeverity;
}

export function detectPatterns(history: DecisionLike[], profile: BehaviorProfile): DetectedPattern[] {
  if (history.length < 3) return [];
  const out: DetectedPattern[] = [];
  const negTags = history.filter((d) => d.scoreDiff < 0).flatMap((d) => d.tags);
  const count = (tag: string) => negTags.filter((t) => t === tag).length;

  if (count("emotional") >= 2) {
    out.push({ id: "emotional-spending", severity: "risk" });
  }
  if (count("social") >= 2 || profile.socialPressure >= 65) {
    out.push({ id: "social-pressure", severity: "watch" });
  }
  if (count("shopping") >= 2 || count("impulse") >= 2) {
    out.push({ id: "fomo-spending", severity: "risk" });
  }
  if (count("subscription") >= 1) {
    out.push({ id: "sub-leakage", severity: "watch" });
  }
  if (profile.goalCommitment >= 65) {
    out.push({ id: "goal-oriented", severity: "good" });
  }
  return out.slice(0, 3);
}

export type MoodTone = "positive" | "warning" | "neutral" | "danger";

export type MoodCode =
  | "warming_up"
  | "emotionally_spending"
  | "social_pressure_active"
  | "yolo_mode"
  | "smart_saver_energy"
  | "discipline_era"
  | "locked_in"
  | "balanced_vibe";

export interface FinancialMood {
  code: MoodCode;
  tone: MoodTone;
}

export function computeFinancialMood(profile: BehaviorProfile, history: DecisionLike[]): FinancialMood {
  if (history.length === 0) {
    return { code: "warming_up", tone: "neutral" };
  }
  const recent = history.slice(-3);
  const recentBad = recent.filter((d) => d.scoreDiff < 0).length;
  const recentGood = recent.filter((d) => d.scoreDiff > 0).length;

  if (recentBad >= 2 && profile.emotionalTrigger === "emotional") {
    return { code: "emotionally_spending", tone: "danger" };
  }
  if (recentBad >= 2 && profile.socialPressure >= 60) {
    return { code: "social_pressure_active", tone: "warning" };
  }
  if (recentBad >= 2) {
    return { code: "yolo_mode", tone: "warning" };
  }
  if (recentGood >= 2 && profile.savingDiscipline >= 60) {
    return { code: "smart_saver_energy", tone: "positive" };
  }
  if (recentGood >= 2) {
    return { code: "discipline_era", tone: "positive" };
  }
  if (profile.goalCommitment >= 60) {
    return { code: "locked_in", tone: "positive" };
  }
  return { code: "balanced_vibe", tone: "neutral" };
}
