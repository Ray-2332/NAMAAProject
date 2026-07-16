import { desc, eq } from "drizzle-orm";
import {
  db,
  challengeInstancesTable,
  decisionsTable,
  xpEventsTable,
  userProgressTable,
  type Decision,
} from "@workspace/db";
import { getScenarioById, getChoice } from "./scenario-content";
import { computeBehaviorProfile, type DecisionLike } from "./behavior-profile";
import { determineReactionCode, type CoachReaction } from "./coach-reaction";
import { xpForChoice, levelForXp, clampScore, clampBalance } from "./leveling";
import {
  toSnapshot,
  type ProgressSnapshot,
  PROFILE_HISTORY_LIMIT,
  todayUtc,
  computeStreakUpdate,
  computeUserStats,
} from "./progress-service";
import { evaluateAndUnlockAchievements, type AchievementView } from "./achievements-service";
import { HttpError } from "../lib/http-error";

const UNIQUE_VIOLATION = "23505";

export interface RecordDecisionResult {
  decision: Decision;
  progress: ProgressSnapshot;
  reaction: CoachReaction;
  newlyUnlockedAchievements: AchievementView[];
}

/**
 * Resolves a pending challenge into a decision: validates the challenge
 * belongs to this user and hasn't already been resolved/expired, computes
 * consequences server-side from the scenario content (never trusting
 * client-submitted point values), and atomically records the decision,
 * awards XP, and updates streak/level/score/balance.
 *
 * Wrapped in a single DB transaction with row-level locking on both the
 * challenge instance and the progress row, so concurrent duplicate
 * submissions for the same challenge cannot double-award XP.
 */
export async function recordDecision(
  userId: string,
  challengeId: string,
  choiceId: number,
): Promise<RecordDecisionResult> {
  try {
    return await db.transaction(async (tx) => {
      const [instance] = await tx
        .select()
        .from(challengeInstancesTable)
        .where(eq(challengeInstancesTable.id, challengeId))
        .for("update");

      if (!instance || instance.userId !== userId) {
        throw new HttpError(404, "Challenge not found");
      }
      if (instance.status === "resolved") {
        throw new HttpError(409, "Challenge already resolved");
      }
      if (instance.status === "expired" || instance.expiresAt < new Date()) {
        if (instance.status === "pending") {
          await tx
            .update(challengeInstancesTable)
            .set({ status: "expired" })
            .where(eq(challengeInstancesTable.id, instance.id));
        }
        throw new HttpError(410, "Challenge expired");
      }

      const scenario = getScenarioById(instance.scenarioId);
      if (!scenario) {
        throw new HttpError(500, "Scenario content unavailable");
      }
      const choice = getChoice(scenario, choiceId);
      if (!choice) {
        throw new HttpError(400, "Invalid choice for this challenge");
      }

      const xpAwarded = xpForChoice(choice.scoreDiff);

      const [decision] = await tx
        .insert(decisionsTable)
        .values({
          userId,
          challengeInstanceId: instance.id,
          scenarioId: scenario.id,
          choiceId: choice.id,
          category: scenario.category,
          tags: choice.tags,
          balanceDiff: choice.balanceDiff,
          scoreDiff: choice.scoreDiff,
          xpAwarded,
        })
        .returning();
      if (!decision) {
        throw new HttpError(500, "Failed to record decision");
      }

      await tx
        .update(challengeInstancesTable)
        .set({ status: "resolved", resolvedAt: new Date() })
        .where(eq(challengeInstancesTable.id, instance.id));

      await tx.insert(xpEventsTable).values({
        userId,
        amount: xpAwarded,
        reason: "decision_completed",
        sourceType: "decision",
        sourceId: decision.id,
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

      const today = todayUtc();
      const streak = computeStreakUpdate(progress, today);
      const newXp = progress.xp + xpAwarded;

      const [updatedProgress] = await tx
        .update(userProgressTable)
        .set({
          xp: newXp,
          level: levelForXp(newXp),
          currentStreak: streak.currentStreak,
          longestStreak: streak.longestStreak,
          lastActivityDate: streak.lastActivityDate,
          virtualBalance: clampBalance(progress.virtualBalance + choice.balanceDiff),
          score: clampScore(progress.score + choice.scoreDiff),
          updatedAt: new Date(),
        })
        .where(eq(userProgressTable.userId, userId))
        .returning();
      if (!updatedProgress) {
        throw new HttpError(500, "Failed to update progress");
      }

      const stats = await computeUserStats(tx, userId, updatedProgress);
      const newlyUnlockedAchievements = await evaluateAndUnlockAchievements(tx, userId, stats);

      const priorHistoryDesc = await tx
        .select()
        .from(decisionsTable)
        .where(eq(decisionsTable.userId, userId))
        .orderBy(desc(decisionsTable.createdAt))
        .limit(PROFILE_HISTORY_LIMIT + 1);
      const priorHistory: DecisionLike[] = priorHistoryDesc
        .filter((d) => d.id !== decision.id)
        .reverse()
        .map((d) => ({
          scenarioId: d.scenarioId,
          category: d.category as DecisionLike["category"],
          tags: d.tags,
          scoreDiff: d.scoreDiff,
          createdAt: d.createdAt,
        }));
      const profile = computeBehaviorProfile(priorHistory);
      const reaction = determineReactionCode({
        choiceTags: choice.tags,
        scenarioId: scenario.id,
        priorHistory,
        profile,
      });

      return { decision, progress: toSnapshot(updatedProgress), reaction, newlyUnlockedAchievements };
    });
  } catch (err) {
    if (err instanceof HttpError) throw err;
    if (typeof err === "object" && err !== null && "code" in err && err.code === UNIQUE_VIOLATION) {
      throw new HttpError(409, "Challenge already resolved");
    }
    throw err;
  }
}
