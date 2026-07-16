// Server-authoritative daily habit catalog. One row per calendar day per
// habit is persisted in habit_completions on completion — the frontend only
// ever sees this static content plus real completion state from the DB.

import type { Bi } from "./scenario-content";

export interface HabitDefinition {
  code: string;
  title: Bi;
  emoji: string;
  xpReward: number;
}

export const HABITS: HabitDefinition[] = [
  {
    code: "track_spending",
    title: { en: "Track today's spending", ar: "تتبّع مصروفك اليوم" },
    emoji: "📝",
    xpReward: 8,
  },
  {
    code: "skip_purchase",
    title: { en: "Skip one unnecessary purchase", ar: "تجنّب مصروف غير ضروري" },
    emoji: "🚫",
    xpReward: 8,
  },
  {
    code: "review_budget",
    title: { en: "Review your budget", ar: "راجع ميزانيتك" },
    emoji: "📊",
    xpReward: 8,
  },
  {
    code: "save_something",
    title: { en: "Save even a small amount", ar: "احفظ مبلغ ولو بسيط" },
    emoji: "💰",
    xpReward: 8,
  },
  {
    code: "reflect_choice",
    title: { en: "Reflect on a financial decision you made today", ar: "تأمّل بقرار مالي اتخذته اليوم" },
    emoji: "🧠",
    xpReward: 8,
  },
];

export function getHabitByCode(code: string): HabitDefinition | undefined {
  return HABITS.find((h) => h.code === code);
}
