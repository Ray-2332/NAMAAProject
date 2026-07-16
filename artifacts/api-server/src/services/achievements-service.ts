import { eq, and } from "drizzle-orm";
import { db, userAchievementsTable, xpEventsTable, userProgressTable, type UserAchievement } from "@workspace/db";
import { ACHIEVEMENTS, getAchievementByCode, type AchievementDefinition } from "./achievements-catalog";
import { getOrCreateProgress, computeUserStats, toSnapshot, type UserStats, type ProgressSnapshot } from "./progress-service";
import { levelForXp } from "./leveling";
import { HttpError } from "../lib/http-error";

export interface AchievementView {
  code: string;
  title: AchievementDefinition["title"];
  description: AchievementDefinition["description"];
  emoji: string;
  rewardXp: number;
  unlocked: boolean;
  unlockedAt: string | null;
  claimed: boolean;
  progressCurrent: number;
  progressTarget: number;
}

function toView(def: AchievementDefinition, stats: UserStats, row?: UserAchievement): AchievementView {
  const progress = def.progress(stats);
  return {
    code: def.code,
    title: def.title,
    description: def.description,
    emoji: def.emoji,
    rewardXp: def.rewardXp,
    unlocked: !!row,
    unlockedAt: row ? row.unlockedAt.toISOString() : null,
    claimed: !!row?.claimedAt,
    progressCurrent: progress.current,
    progressTarget: progress.target,
  };
}

/** Full catalog merged with this user's real unlock/claim state. */
export async function getAchievementsForUser(userId: string): Promise<AchievementView[]> {
  const progress = await getOrCreateProgress(userId);
  const stats = await computeUserStats(db, userId, progress);
  const rows = await db.select().from(userAchievementsTable).where(eq(userAchievementsTable.userId, userId));
  const byCode = new Map(rows.map((r) => [r.achievementCode, r]));

  return ACHIEVEMENTS.map((def) => toView(def, stats, byCode.get(def.code)));
}

/**
 * Evaluates the full catalog against `stats` and persists any newly-met
 * achievements. Must run inside the same transaction as the write that
 * produced `stats`, so an unlock can never be evaluated against stale data.
 * Returns the newly unlocked achievements (for a celebration toast) — already
 * unlocked ones are silently skipped via onConflictDoNothing.
 */
export async function evaluateAndUnlockAchievements(
  tx: Pick<typeof db, "select" | "insert">,
  userId: string,
  stats: UserStats,
): Promise<AchievementView[]> {
  const eligible = ACHIEVEMENTS.filter((def) => def.isUnlocked(stats));
  if (eligible.length === 0) return [];

  const existing = await tx
    .select({ achievementCode: userAchievementsTable.achievementCode })
    .from(userAchievementsTable)
    .where(eq(userAchievementsTable.userId, userId));
  const existingCodes = new Set(existing.map((r) => r.achievementCode));
  const toInsert = eligible.filter((def) => !existingCodes.has(def.code));
  if (toInsert.length === 0) return [];

  const inserted = await tx
    .insert(userAchievementsTable)
    .values(toInsert.map((def) => ({ userId, achievementCode: def.code })))
    .onConflictDoNothing()
    .returning();

  return inserted.map((row) => toView(getAchievementByCode(row.achievementCode)!, stats, row));
}

export interface ClaimAchievementResult {
  achievement: AchievementView;
  progress: ProgressSnapshot;
}

/** Claims the XP reward for an already-unlocked, not-yet-claimed achievement. */
export async function claimAchievementReward(
  userId: string,
  code: string,
): Promise<ClaimAchievementResult> {
  const def = getAchievementByCode(code);
  if (!def) {
    throw new HttpError(404, "Unknown achievement");
  }

  return db.transaction(async (tx) => {
    const [row] = await tx
      .select()
      .from(userAchievementsTable)
      .where(and(eq(userAchievementsTable.userId, userId), eq(userAchievementsTable.achievementCode, code)))
      .for("update");

    if (!row) {
      throw new HttpError(404, "Achievement not unlocked");
    }
    if (row.claimedAt) {
      throw new HttpError(409, "Reward already claimed");
    }

    await tx.insert(xpEventsTable).values({
      userId,
      amount: def.rewardXp,
      reason: "achievement_reward",
      sourceType: "achievement",
      sourceId: `${userId}:${code}`,
    });

    const [progress] = await tx
      .select()
      .from(userProgressTable)
      .where(eq(userProgressTable.userId, userId))
      .for("update");
    if (!progress) {
      throw new HttpError(500, "Failed to load progress");
    }

    const newXp = progress.xp + def.rewardXp;
    const [updatedProgress] = await tx
      .update(userProgressTable)
      .set({ xp: newXp, level: levelForXp(newXp), updatedAt: new Date() })
      .where(eq(userProgressTable.userId, userId))
      .returning();
    if (!updatedProgress) {
      throw new HttpError(500, "Failed to update progress");
    }

    const [claimedRow] = await tx
      .update(userAchievementsTable)
      .set({ claimedAt: new Date() })
      .where(eq(userAchievementsTable.id, row.id))
      .returning();
    if (!claimedRow) {
      throw new HttpError(500, "Failed to claim achievement");
    }

    const stats = await computeUserStats(tx, userId, updatedProgress);
    return { achievement: toView(def, stats, claimedRow), progress: toSnapshot(updatedProgress) };
  });
}
