// Pattern-aware post-decision reaction — ported from the client-side
// prototype's getCoachReaction(), minus the baked-in bilingual strings.
// Returns a stable reasonCode + tone + numeric meta; the frontend (or the
// Phase 3 AI assistant) turns that into an actual message.

import type { BehaviorProfile, DecisionLike } from "./behavior-profile";

export type ReactionTone = "win" | "warn" | "mixed";

export type ReactionCode =
  | "repeated_impulse"
  | "restraint_streak"
  | "social_pressure_impulse"
  | "emotional_impulse"
  | "late_night_impulse"
  | "goal_protected"
  | "smart_compromise"
  | "saving_growth"
  | "impulse_generic"
  | "neutral";

export interface CoachReaction {
  reasonCode: ReactionCode;
  tone: ReactionTone;
  /** Small numeric context a message template might need, e.g. streak length. */
  meta: Record<string, number>;
}

export interface DetermineReactionParams {
  choiceTags: string[];
  scenarioId: string;
  /** Decisions strictly before this one, oldest-first. */
  priorHistory: DecisionLike[];
  profile: BehaviorProfile;
}

export function determineReactionCode({
  choiceTags,
  scenarioId,
  priorHistory,
  profile,
}: DetermineReactionParams): CoachReaction {
  const sameScenarioImpulses = priorHistory.filter(
    (d) => d.scenarioId === scenarioId && d.tags.includes("impulse"),
  ).length;

  let restraintStreak = 0;
  for (let i = priorHistory.length - 1; i >= 0; i--) {
    if (priorHistory[i]!.tags.includes("restraint")) restraintStreak++;
    else break;
  }

  if (choiceTags.includes("impulse") && sameScenarioImpulses >= 2) {
    return {
      reasonCode: "repeated_impulse",
      tone: "warn",
      meta: { count: sameScenarioImpulses + 1 },
    };
  }

  if (choiceTags.includes("restraint") && restraintStreak >= 2) {
    return {
      reasonCode: "restraint_streak",
      tone: "win",
      meta: { count: restraintStreak + 1 },
    };
  }

  if (choiceTags.includes("social") && choiceTags.includes("impulse") && profile.socialPressure > 60) {
    return { reasonCode: "social_pressure_impulse", tone: "warn", meta: {} };
  }

  if (choiceTags.includes("emotional") && choiceTags.includes("impulse")) {
    return { reasonCode: "emotional_impulse", tone: "warn", meta: {} };
  }

  if (choiceTags.includes("late_night") && choiceTags.includes("impulse")) {
    return { reasonCode: "late_night_impulse", tone: "warn", meta: {} };
  }

  if (choiceTags.includes("goal_protect")) {
    return { reasonCode: "goal_protected", tone: "win", meta: {} };
  }

  if (choiceTags.includes("smart_compromise")) {
    return { reasonCode: "smart_compromise", tone: "win", meta: {} };
  }

  if (choiceTags.includes("saving") || choiceTags.includes("investment")) {
    return { reasonCode: "saving_growth", tone: "win", meta: {} };
  }

  if (choiceTags.includes("impulse")) {
    return { reasonCode: "impulse_generic", tone: "warn", meta: {} };
  }

  return { reasonCode: "neutral", tone: "mixed", meta: {} };
}
