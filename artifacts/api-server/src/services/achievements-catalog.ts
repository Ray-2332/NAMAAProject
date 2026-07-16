// Server-authoritative achievement catalog. Unlock state and reward XP are
// never client-supplied — every definition here is a pure function over
// real persisted stats (progress row + decision/habit counts), evaluated by
// achievements-service.ts after any action that could change them.

import type { Bi } from "./scenario-content";
import type { UserStats } from "./progress-service";

export interface AchievementProgress {
  current: number;
  target: number;
}

export interface AchievementDefinition {
  code: string;
  title: Bi;
  description: Bi;
  emoji: string;
  rewardXp: number;
  isUnlocked(stats: UserStats): boolean;
  progress(stats: UserStats): AchievementProgress;
}

function capped(current: number, target: number): AchievementProgress {
  return { current: Math.min(current, target), target };
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    code: "journey_chosen",
    title: { en: "First Step", ar: "الخطوة الأولى" },
    description: { en: "Choose your financial journey", ar: "اختر مسارك المالي" },
    emoji: "🧭",
    rewardXp: 10,
    isUnlocked: (s) => s.journey !== null,
    progress: (s) => capped(s.journey !== null ? 1 : 0, 1),
  },
  {
    code: "first_decision",
    title: { en: "Getting Started", ar: "بداية الطريق" },
    description: { en: "Complete your first challenge", ar: "أكمل أول تحدي لك" },
    emoji: "🌱",
    rewardXp: 20,
    isUnlocked: (s) => s.totalDecisions >= 1,
    progress: (s) => capped(s.totalDecisions, 1),
  },
  {
    code: "five_decisions",
    title: { en: "Building Momentum", ar: "اكتساب الزخم" },
    description: { en: "Complete 5 challenges", ar: "أكمل 5 تحديات" },
    emoji: "🔥",
    rewardXp: 30,
    isUnlocked: (s) => s.totalDecisions >= 5,
    progress: (s) => capped(s.totalDecisions, 5),
  },
  {
    code: "twenty_decisions",
    title: { en: "Seasoned Decision-Maker", ar: "صاحب قرار محنّك" },
    description: { en: "Complete 20 challenges", ar: "أكمل 20 تحدي" },
    emoji: "🏆",
    rewardXp: 60,
    isUnlocked: (s) => s.totalDecisions >= 20,
    progress: (s) => capped(s.totalDecisions, 20),
  },
  {
    code: "streak_3",
    title: { en: "3-Day Streak", ar: "3 أيام متتالية" },
    description: { en: "Stay active 3 days in a row", ar: "حافظ على نشاطك 3 أيام متتالية" },
    emoji: "✨",
    rewardXp: 25,
    isUnlocked: (s) => s.longestStreak >= 3,
    progress: (s) => capped(s.longestStreak, 3),
  },
  {
    code: "streak_7",
    title: { en: "Week Warrior", ar: "أسبوع كامل من الالتزام" },
    description: { en: "Stay active 7 days in a row", ar: "حافظ على نشاطك 7 أيام متتالية" },
    emoji: "🔥",
    rewardXp: 60,
    isUnlocked: (s) => s.longestStreak >= 7,
    progress: (s) => capped(s.longestStreak, 7),
  },
  {
    code: "streak_30",
    title: { en: "Unstoppable", ar: "لا يُوقَف" },
    description: { en: "Stay active 30 days in a row", ar: "حافظ على نشاطك 30 يوم متتالي" },
    emoji: "👑",
    rewardXp: 150,
    isUnlocked: (s) => s.longestStreak >= 30,
    progress: (s) => capped(s.longestStreak, 30),
  },
  {
    code: "level_5",
    title: { en: "Level 5", ar: "المستوى 5" },
    description: { en: "Reach level 5", ar: "وصلت للمستوى 5" },
    emoji: "⭐",
    rewardXp: 40,
    isUnlocked: (s) => s.level >= 5,
    progress: (s) => capped(s.level, 5),
  },
  {
    code: "level_10",
    title: { en: "Level 10", ar: "المستوى 10" },
    description: { en: "Reach level 10", ar: "وصلت للمستوى 10" },
    emoji: "🌟",
    rewardXp: 80,
    isUnlocked: (s) => s.level >= 10,
    progress: (s) => capped(s.level, 10),
  },
  {
    code: "level_13",
    title: { en: "Achievement Stage", ar: "مرحلة الإنجاز" },
    description: { en: "Reach the final journey stage", ar: "وصلت لمرحلة الإنجاز في مسارك" },
    emoji: "💎",
    rewardXp: 120,
    isUnlocked: (s) => s.level >= 13,
    progress: (s) => capped(s.level, 13),
  },
  {
    code: "xp_500",
    title: { en: "500 XP Club", ar: "نادي الـ500 نقطة خبرة" },
    description: { en: "Earn a total of 500 XP", ar: "اجمع 500 نقطة خبرة" },
    emoji: "🎯",
    rewardXp: 40,
    isUnlocked: (s) => s.xp >= 500,
    progress: (s) => capped(s.xp, 500),
  },
  {
    code: "habit_starter",
    title: { en: "Habit Starter", ar: "بداية العادة" },
    description: { en: "Complete your first daily habit", ar: "أكمل أول عادة يومية لك" },
    emoji: "✅",
    rewardXp: 15,
    isUnlocked: (s) => s.totalHabits >= 1,
    progress: (s) => capped(s.totalHabits, 1),
  },
  {
    code: "habit_streak_7",
    title: { en: "Habit Builder", ar: "بانِي العادات" },
    description: { en: "Complete 7 daily habits total", ar: "أكمل 7 عادات يومية بالمجموع" },
    emoji: "🧱",
    rewardXp: 50,
    isUnlocked: (s) => s.totalHabits >= 7,
    progress: (s) => capped(s.totalHabits, 7),
  },
];

export function getAchievementByCode(code: string): AchievementDefinition | undefined {
  return ACHIEVEMENTS.find((a) => a.code === code);
}
