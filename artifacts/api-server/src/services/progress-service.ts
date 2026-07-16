import { and, count, desc, eq, gte, lt } from "drizzle-orm";
import {
  db,
  userProgressTable,
  decisionsTable,
  habitCompletionsTable,
  userAchievementsTable,
  JOURNEYS,
  type UserProgress,
  type Decision,
  type Journey,
} from "@workspace/db";
import { xpToNextLevel, stageForLevel, type JourneyStage } from "./leveling";
import type { DecisionLike } from "./behavior-profile";
import { HttpError } from "../lib/http-error";

export { JOURNEYS };
export type { Journey };

export const PROFILE_HISTORY_LIMIT = 50;

/**
 * Recent decisions mapped to the shape behavior-profile.ts's pure functions
 * expect, oldest-first. Shared by the challenge engine (picks the next
 * scenario) and the behavior-profile endpoint (reports the current profile).
 */
export async function getRecentDecisionsForProfile(userId: string): Promise<DecisionLike[]> {
  const rows = await db
    .select()
    .from(decisionsTable)
    .where(eq(decisionsTable.userId, userId))
    .orderBy(desc(decisionsTable.createdAt))
    .limit(PROFILE_HISTORY_LIMIT);

  return rows.reverse().map((d) => ({
    scenarioId: d.scenarioId,
    category: d.category as DecisionLike["category"],
    tags: d.tags,
    scoreDiff: d.scoreDiff,
    createdAt: d.createdAt,
  }));
}

export interface ProgressSnapshot extends UserProgress {
  xpToNextLevel: number;
  stage: JourneyStage;
}

export function toSnapshot(progress: UserProgress): ProgressSnapshot {
  return {
    ...progress,
    xpToNextLevel: xpToNextLevel(progress.xp),
    stage: stageForLevel(progress.level),
  };
}

/** Reads the user's progress row, lazily creating it with defaults on first access. */
export async function getOrCreateProgress(userId: string): Promise<UserProgress> {
  const [existing] = await db
    .select()
    .from(userProgressTable)
    .where(eq(userProgressTable.userId, userId))
    .limit(1);
  if (existing) return existing;

  const [created] = await db
    .insert(userProgressTable)
    .values({ userId })
    .onConflictDoNothing()
    .returning();
  if (created) return created;

  // Lost a create race to a concurrent request — read back what it inserted.
  const [row] = await db
    .select()
    .from(userProgressTable)
    .where(eq(userProgressTable.userId, userId))
    .limit(1);
  if (!row) {
    throw new HttpError(500, "Failed to initialize progress");
  }
  return row;
}

/** Sets (or changes) the user's classified journey. Idempotent — safe to call again. */
export async function setJourney(userId: string, journey: Journey): Promise<UserProgress> {
  await getOrCreateProgress(userId);
  const [updated] = await db
    .update(userProgressTable)
    .set({ journey, updatedAt: new Date() })
    .where(eq(userProgressTable.userId, userId))
    .returning();
  if (!updated) {
    throw new HttpError(500, "Failed to set journey");
  }
  return updated;
}

// --- Daily activity (streak) --------------------------------------------
// Shared by decision-service and habits-service: any user action that counts
// as "showing up today" runs through this same day-boundary logic, so the
// streak can never drift depending on which action triggered it.

export function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function isConsecutiveDay(lastDateStr: string | null, todayStr: string): boolean {
  if (!lastDateStr) return false;
  const last = new Date(`${lastDateStr}T00:00:00Z`).getTime();
  const today = new Date(`${todayStr}T00:00:00Z`).getTime();
  return Math.round((today - last) / 86_400_000) === 1;
}

export interface StreakUpdate {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string;
}

export function computeStreakUpdate(
  progress: Pick<UserProgress, "currentStreak" | "longestStreak" | "lastActivityDate">,
  today: string,
): StreakUpdate {
  const newStreak =
    progress.lastActivityDate === today
      ? progress.currentStreak
      : isConsecutiveDay(progress.lastActivityDate, today)
        ? progress.currentStreak + 1
        : 1;
  return {
    currentStreak: newStreak,
    longestStreak: Math.max(progress.longestStreak, newStreak),
    lastActivityDate: today,
  };
}

// --- Achievement stats ----------------------------------------------------
// The real, persisted inputs achievement criteria are evaluated against.
// Accepts either `db` or an in-flight transaction so callers can compute
// stats consistently inside the same transaction as the write that changed them.

export interface UserStats {
  xp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  totalDecisions: number;
  totalHabits: number;
  journey: Journey | null;
}

export async function computeUserStats(
  executor: Pick<typeof db, "select">,
  userId: string,
  progress: UserProgress,
): Promise<UserStats> {
  const [decisionRows, habitRows] = await Promise.all([
    executor
      .select({ total: count() })
      .from(decisionsTable)
      .where(eq(decisionsTable.userId, userId)),
    executor
      .select({ total: count() })
      .from(habitCompletionsTable)
      .where(eq(habitCompletionsTable.userId, userId)),
  ]);

  return {
    xp: progress.xp,
    level: progress.level,
    currentStreak: progress.currentStreak,
    longestStreak: progress.longestStreak,
    totalDecisions: decisionRows[0]?.total ?? 0,
    totalHabits: habitRows[0]?.total ?? 0,
    journey: progress.journey,
  };
}

// --- Activity calendar -----------------------------------------------------
// Derived entirely from real rows (decisions, habit completions, achievement
// unlocks) for the requested month — nothing extra is stored for this.

export interface CalendarDay {
  date: string;
  active: boolean;
  achievementCodes: string[];
}

export interface CalendarSnapshot {
  month: string;
  days: CalendarDay[];
}

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

export async function getActivityCalendar(userId: string, month: string): Promise<CalendarSnapshot> {
  if (!MONTH_PATTERN.test(month)) {
    throw new HttpError(400, "month must be in YYYY-MM format");
  }
  const [yearStr, monthStr] = month.split("-");
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  const rangeStart = new Date(Date.UTC(year, monthIndex, 1));
  const rangeEnd = new Date(Date.UTC(year, monthIndex + 1, 1));
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const rangeStartDateStr = rangeStart.toISOString().slice(0, 10);
  const rangeEndDateStr = rangeEnd.toISOString().slice(0, 10);

  const [decisionRows, habitRows, achievementRows] = await Promise.all([
    db
      .select({ createdAt: decisionsTable.createdAt })
      .from(decisionsTable)
      .where(
        and(
          eq(decisionsTable.userId, userId),
          gte(decisionsTable.createdAt, rangeStart),
          lt(decisionsTable.createdAt, rangeEnd),
        ),
      ),
    db
      .select({ date: habitCompletionsTable.date })
      .from(habitCompletionsTable)
      .where(
        and(
          eq(habitCompletionsTable.userId, userId),
          gte(habitCompletionsTable.date, rangeStartDateStr),
          lt(habitCompletionsTable.date, rangeEndDateStr),
        ),
      ),
    db
      .select({
        achievementCode: userAchievementsTable.achievementCode,
        unlockedAt: userAchievementsTable.unlockedAt,
      })
      .from(userAchievementsTable)
      .where(
        and(
          eq(userAchievementsTable.userId, userId),
          gte(userAchievementsTable.unlockedAt, rangeStart),
          lt(userAchievementsTable.unlockedAt, rangeEnd),
        ),
      ),
  ]);

  const activeDates = new Set<string>();
  for (const r of decisionRows) activeDates.add(r.createdAt.toISOString().slice(0, 10));
  for (const r of habitRows) activeDates.add(r.date);

  const achievementsByDate = new Map<string, string[]>();
  for (const r of achievementRows) {
    const dateStr = r.unlockedAt.toISOString().slice(0, 10);
    const list = achievementsByDate.get(dateStr) ?? [];
    list.push(r.achievementCode);
    achievementsByDate.set(dateStr, list);
  }

  const days: CalendarDay[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${month}-${String(d).padStart(2, "0")}`;
    days.push({
      date: dateStr,
      active: activeDates.has(dateStr),
      achievementCodes: achievementsByDate.get(dateStr) ?? [],
    });
  }

  return { month, days };
}

export interface DecisionPage {
  decisions: Decision[];
  total: number;
  limit: number;
  offset: number;
}

export async function getDecisionHistory(
  userId: string,
  limit: number,
  offset: number,
): Promise<DecisionPage> {
  const [decisions, totalRows] = await Promise.all([
    db
      .select()
      .from(decisionsTable)
      .where(eq(decisionsTable.userId, userId))
      .orderBy(desc(decisionsTable.createdAt))
      .limit(limit)
      .offset(offset),
    db.select({ total: count() }).from(decisionsTable).where(eq(decisionsTable.userId, userId)),
  ]);

  return { decisions, total: totalRows[0]?.total ?? 0, limit, offset };
}
