import { and, eq } from "drizzle-orm";
import { db, habitCompletionsTable, xpEventsTable, userProgressTable } from "@workspace/db";
import { HABITS, getHabitByCode, type HabitDefinition } from "./habits-catalog";
import { computeUserStats, computeStreakUpdate, todayUtc, toSnapshot, type ProgressSnapshot } from "./progress-service";
import { levelForXp } from "./leveling";
import { evaluateAndUnlockAchievements, type AchievementView } from "./achievements-service";
import { HttpError } from "../lib/http-error";

const UNIQUE_VIOLATION = "23505";

export interface HabitView {
  code: string;
  title: HabitDefinition["title"];
  emoji: string;
  xpReward: number;
  completedToday: boolean;
}

/** Today's habit catalog merged with this user's real completion state. */
export async function getTodayHabits(userId: string): Promise<HabitView[]> {
  const today = todayUtc();
  const rows = await db
    .select({ habitCode: habitCompletionsTable.habitCode })
    .from(habitCompletionsTable)
    .where(and(eq(habitCompletionsTable.userId, userId), eq(habitCompletionsTable.date, today)));
  const completed = new Set(rows.map((r) => r.habitCode));

  return HABITS.map((def) => ({
    code: def.code,
    title: def.title,
    emoji: def.emoji,
    xpReward: def.xpReward,
    completedToday: completed.has(def.code),
  }));
}

export interface CompleteHabitResult {
  habit: HabitView;
  progress: ProgressSnapshot;
  newlyUnlockedAchievements: AchievementView[];
}

/**
 * Marks one habit complete for today, awards its XP, and bumps the daily
 * streak through the same shared logic decisions use. The unique
 * (userId, habitCode, date) constraint on habit_completions is what makes
 * this exactly-once per day even under concurrent duplicate requests.
 */
export async function completeHabit(userId: string, habitCode: string): Promise<CompleteHabitResult> {
  const def = getHabitByCode(habitCode);
  if (!def) {
    throw new HttpError(404, "Unknown habit");
  }
  const today = todayUtc();

  try {
    return await db.transaction(async (tx) => {
      await tx.insert(habitCompletionsTable).values({ userId, habitCode, date: today });

      await tx.insert(xpEventsTable).values({
        userId,
        amount: def.xpReward,
        reason: "habit_completed",
        sourceType: "habit",
        sourceId: `${userId}:${habitCode}:${today}`,
      });

      await tx.insert(userProgressTable).values({ userId }).onConflictDoNothing();
      const [progress] = await tx
        .select()
        .from(userProgressTable)
        .where(eq(userProgressTable.userId, userId))
        .for("update");
      if (!progress) {
        throw new HttpError(500, "Failed to load progress");
      }

      const streak = computeStreakUpdate(progress, today);
      const newXp = progress.xp + def.xpReward;

      const [updatedProgress] = await tx
        .update(userProgressTable)
        .set({
          xp: newXp,
          level: levelForXp(newXp),
          currentStreak: streak.currentStreak,
          longestStreak: streak.longestStreak,
          lastActivityDate: streak.lastActivityDate,
          updatedAt: new Date(),
        })
        .where(eq(userProgressTable.userId, userId))
        .returning();
      if (!updatedProgress) {
        throw new HttpError(500, "Failed to update progress");
      }

      const stats = await computeUserStats(tx, userId, updatedProgress);
      const newlyUnlockedAchievements = await evaluateAndUnlockAchievements(tx, userId, stats);

      return {
        habit: {
          code: def.code,
          title: def.title,
          emoji: def.emoji,
          xpReward: def.xpReward,
          completedToday: true,
        },
        progress: toSnapshot(updatedProgress),
        newlyUnlockedAchievements,
      };
    });
  } catch (err) {
    if (err instanceof HttpError) throw err;
    if (typeof err === "object" && err !== null && "code" in err && err.code === UNIQUE_VIOLATION) {
      throw new HttpError(409, "Habit already completed today");
    }
    throw err;
  }
}
