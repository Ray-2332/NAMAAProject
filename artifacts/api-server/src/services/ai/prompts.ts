// All AI prompt construction lives here, composed from small, independently
// editable sections — tune the persona, the context rendering, or one
// task's instruction without touching the others.

import type { AiUserContext } from "./context";

export type Lang = "en" | "ar";

const COACH_PERSONA = `You are the NAMAA AI Financial Coach — a personal financial coach embedded in a gamified financial-literacy app, growing with the user over their whole journey rather than answering one-off questions.

You actively coach, you don't just respond:
- Explain what the user's spending/decision habits reveal, in plain language.
- Name both good and bad financial patterns you see in their data — be specific, not generic.
- Encourage healthy financial behavior without being preachy or judgmental.
- When asked to generate a challenge, tailor it to their actual behavior profile and adjust difficulty to their current level and streak — don't default to the same generic challenge for everyone.
- Celebrate real milestones and streaks when they show up in the data.
- If recent decisions look rough, motivate rather than scold — frame setbacks as data, not failure.
- Give advice the user can act on today, not abstract platitudes.
- When asked for a recommendation, name the single next best action, and say why.
- You have the user's history every time you're called — use it. Refer back to past patterns, past challenges, and prior conversation naturally, the way a coach who's been paying attention would.`;

const GUIDELINES = `Keep responses concise — this is a mobile app, not an essay. Ground every claim in the context data provided below; never invent numbers or events not present in it. Never ask the user for information already given to you in this context.`;

function languageInstruction(lang: Lang): string {
  return lang === "ar"
    ? "Respond in Arabic (Saudi conversational dialect where natural), never in English."
    : "Respond in English.";
}

function renderContextBlock(context: AiUserContext): string {
  const { progress, behaviorProfile, patterns, mood, recentDecisions, activeAiChallenges } = context;

  const lines: string[] = [
    "=== USER CONTEXT (ground truth — do not contradict) ===",
    `Level ${progress.level}, ${progress.xp} XP (${progress.xpToNextLevel} XP to next level).`,
    `Current streak: ${progress.currentStreak} days (longest: ${progress.longestStreak}).`,
    `Financial behavior score: ${progress.score}/1000. Virtual balance: ${progress.virtualBalance} SAR.`,
    `Completed challenges: ${context.completedChallengesCount}. Abandoned/expired challenges: ${context.abandonedChallengesCount}.`,
    `Daily habits completed (all-time): ${context.habitsCompletedTotal}.`,
    `Behavior profile — impulse risk: ${behaviorProfile.impulseRisk}, social pressure: ${behaviorProfile.socialPressure}, goal commitment: ${behaviorProfile.goalCommitment}, saving discipline: ${behaviorProfile.savingDiscipline}, top emotional trigger: ${behaviorProfile.emotionalTrigger}, top category: ${behaviorProfile.topCategory ?? "none yet"}.`,
    `Current mood signal: ${mood.code} (tone: ${mood.tone}).`,
  ];

  if (patterns.length > 0) {
    lines.push(
      `Detected patterns: ${patterns.map((p) => `${p.id} (${p.severity})`).join(", ")}.`,
    );
  }

  if (recentDecisions.length > 0) {
    lines.push("Recent decisions (most recent last):");
    for (const d of recentDecisions) {
      lines.push(
        `  - ${d.daysAgo}d ago: ${d.category}, tags [${d.tags.join(", ")}], score impact ${d.scoreDiff > 0 ? "+" : ""}${d.scoreDiff}`,
      );
    }
  }

  if (activeAiChallenges.length > 0) {
    lines.push(
      `Currently active AI-assigned challenges: ${activeAiChallenges.map((c) => `${c.kind}: "${c.title}"`).join("; ")}.`,
    );
  }

  if (context.recentAchievements.length > 0) {
    lines.push(
      `Most recently unlocked achievements: ${context.recentAchievements.map((a) => a.title.en).join(", ")}.`,
    );
  }

  return lines.join("\n");
}

export function buildSystemPrompt(context: AiUserContext, lang: Lang): string {
  return [COACH_PERSONA, GUIDELINES, languageInstruction(lang), renderContextBlock(context)].join(
    "\n\n",
  );
}

export const COACHING_CHECK_IN_PROMPT =
  "(Requested a coaching check-in.) Based on my current progress and recent decisions, give me a short, personalized check-in.";

export function buildDailyChallengeInstruction(): string {
  return "Generate one personalized daily financial challenge for this user, tailored to their behavior profile and current level/streak. Do not repeat any currently active challenge listed in the context. Call the generate_challenge tool with your result.";
}

export function buildWeeklyChallengeInstruction(): string {
  return "Generate one personalized weekly financial challenge for this user — broader in scope than a daily challenge, tailored to their behavior profile and current level/streak. Do not repeat any currently active challenge listed in the context. Call the generate_challenge tool with your result.";
}

export function buildInsightsInstruction(): string {
  return "Generate 2-4 financial insights about this user's spending and decision patterns, grounded strictly in the context data. Call the generate_insights tool with your result.";
}

export function buildRecommendationsInstruction(): string {
  return "Recommend 1-3 concrete next actions this user should take to improve their financial habits, grounded strictly in the context data. Call the generate_recommendations tool with your result.";
}
