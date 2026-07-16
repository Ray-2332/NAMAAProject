import { and, desc, eq, gt } from "drizzle-orm";
import { db, challengeInstancesTable, type ChallengeInstance } from "@workspace/db";
import { getScenarioById, type Scenario } from "./scenario-content";
import { computeBehaviorProfile } from "./behavior-profile";
import { selectNextScenario } from "./challenge-selection";
import { getRecentDecisionsForProfile } from "./progress-service";
import { HttpError } from "../lib/http-error";

const CHALLENGE_TTL_MINUTES = 30;

export interface IssuedChallenge {
  instance: ChallengeInstance;
  scenario: Scenario;
}

/**
 * Returns the user's current pending challenge, or issues a new one by
 * running the adaptive scenario selection over their recent decisions.
 * Idempotent while a challenge is pending — repeated calls return the same
 * instance until it's resolved or expires.
 */
export async function getOrIssueNextChallenge(userId: string): Promise<IssuedChallenge> {
  const [pending] = await db
    .select()
    .from(challengeInstancesTable)
    .where(
      and(
        eq(challengeInstancesTable.userId, userId),
        eq(challengeInstancesTable.status, "pending"),
        gt(challengeInstancesTable.expiresAt, new Date()),
      ),
    )
    .orderBy(desc(challengeInstancesTable.issuedAt))
    .limit(1);

  if (pending) {
    const scenario = getScenarioById(pending.scenarioId);
    if (scenario) {
      return { instance: pending, scenario };
    }
    // Content pool changed since this was issued — fall through and reissue.
  }

  const history = await getRecentDecisionsForProfile(userId);
  const profile = computeBehaviorProfile(history);
  const scenario = selectNextScenario(history, profile);

  const expiresAt = new Date(Date.now() + CHALLENGE_TTL_MINUTES * 60 * 1000);
  const [instance] = await db
    .insert(challengeInstancesTable)
    .values({ userId, scenarioId: scenario.id, status: "pending", expiresAt })
    .returning();
  if (!instance) {
    throw new HttpError(500, "Failed to issue challenge");
  }

  return { instance, scenario };
}
