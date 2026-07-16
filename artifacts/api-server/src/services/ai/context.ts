// Server-side context assembly — the AI never receives anything the client
// submitted directly. Everything here is read fresh from the DB, scoped to
// the authenticated userId, and deliberately excludes PII (no email) —
// only product/behavior data the coach actually needs.

import { and, count, desc, eq } from "drizzle-orm";
import {
  db,
  decisionsTable,
  challengeInstancesTable,
  aiChallengesTable,
  habitCompletionsTable,
  userAchievementsTable,
} from "@workspace/db";
import { getOrCreateProgress, getRecentDecisionsForProfile, toSnapshot } from "../progress-service";
import { computeBehaviorProfile, detectPatterns, computeFinancialMood } from "../behavior-profile";
import { getAchievementByCode } from "../achievements-catalog";
import type { BehaviorProfile, DetectedPattern, FinancialMood } from "../behavior-profile";
import type { ProgressSnapshot } from "../progress-service";

export interface RecentDecisionSummary {
  category: string;
  tags: string[];
  scoreDiff: number;
  daysAgo: number;
}

export interface ActiveAiChallengeSummary {
  kind: string;
  title: string;
  status: string;
}

export interface RecentAchievementSummary {
  code: string;
  title: { en: string; ar: string };
}

export interface AiUserContext {
  progress: ProgressSnapshot;
  behaviorProfile: BehaviorProfile;
  patterns: DetectedPattern[];
  mood: FinancialMood;
  /** Scenario decisions ever resolved — "completed challenges." */
  completedChallengesCount: number;
  /** Scenario challenges issued but left to expire — "failed challenges." */
  abandonedChallengesCount: number;
  recentDecisions: RecentDecisionSummary[];
  activeAiChallenges: ActiveAiChallengeSummary[];
  /** Total daily-habit completions ever, across all habits. */
  habitsCompletedTotal: number;
  /** Most recently unlocked achievements, newest first. */
  recentAchievements: RecentAchievementSummary[];
}

export async function buildUserAiContext(userId: string): Promise<AiUserContext> {
  const [progress, history, completedTotal, abandonedTotal, aiChallenges, habitsTotal, achievementRows] =
    await Promise.all([
      getOrCreateProgress(userId),
      getRecentDecisionsForProfile(userId),
      db.select({ total: count() }).from(decisionsTable).where(eq(decisionsTable.userId, userId)),
      db
        .select({ total: count() })
        .from(challengeInstancesTable)
        .where(
          and(eq(challengeInstancesTable.userId, userId), eq(challengeInstancesTable.status, "expired")),
        ),
      db
        .select()
        .from(aiChallengesTable)
        .where(and(eq(aiChallengesTable.userId, userId), eq(aiChallengesTable.status, "active"))),
      db
        .select({ total: count() })
        .from(habitCompletionsTable)
        .where(eq(habitCompletionsTable.userId, userId)),
      db
        .select()
        .from(userAchievementsTable)
        .where(eq(userAchievementsTable.userId, userId))
        .orderBy(desc(userAchievementsTable.unlockedAt))
        .limit(3),
    ]);

  const recentAchievements: RecentAchievementSummary[] = achievementRows
    .map((row) => {
      const def = getAchievementByCode(row.achievementCode);
      return def ? { code: def.code, title: def.title } : null;
    })
    .filter((a) => a !== null);

  const behaviorProfile = computeBehaviorProfile(history);
  const patterns = detectPatterns(history, behaviorProfile);
  const mood = computeFinancialMood(behaviorProfile, history);

  const now = Date.now();
  const recentDecisions: RecentDecisionSummary[] = history.slice(-10).map((d) => ({
    category: d.category,
    tags: d.tags,
    scoreDiff: d.scoreDiff,
    daysAgo: Math.floor((now - d.createdAt.getTime()) / 86_400_000),
  }));

  return {
    progress: toSnapshot(progress),
    behaviorProfile,
    patterns,
    mood,
    completedChallengesCount: completedTotal[0]?.total ?? 0,
    abandonedChallengesCount: abandonedTotal[0]?.total ?? 0,
    recentDecisions,
    activeAiChallenges: aiChallenges.map((c) => ({ kind: c.kind, title: c.title, status: c.status })),
    habitsCompletedTotal: habitsTotal[0]?.total ?? 0,
    recentAchievements,
  };
}
