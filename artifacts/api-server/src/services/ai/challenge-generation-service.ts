import { and, eq } from "drizzle-orm";
import { db, aiChallengesTable, type AiChallenge, type AiChallengeKind } from "@workspace/db";
import { buildUserAiContext } from "./context";
import { buildSystemPrompt, buildDailyChallengeInstruction, buildWeeklyChallengeInstruction } from "./prompts";
import { getAiProvider } from "./provider-factory";
import { generatedChallengeJsonSchema, generatedChallengeSchema } from "./schemas";
import type { Lang } from "./prompts";
import { HttpError } from "../../lib/http-error";

const MAX_TOKENS = 512;

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function weekBoundsUtc(): { start: string; end: string } {
  const now = new Date();
  const day = now.getUTCDay(); // 0 = Sunday
  const diffToMonday = day === 0 ? 6 : day - 1;
  const monday = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - diffToMonday),
  );
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  return { start: monday.toISOString().slice(0, 10), end: sunday.toISOString().slice(0, 10) };
}

/**
 * Returns the user's daily/weekly AI challenge for the current period,
 * generating it via the AI provider only if one doesn't already exist —
 * idempotent per (userId, kind, periodStart), so repeat calls within the
 * same day/week never re-invoke (and re-bill) the model.
 */
export async function getOrGenerateChallenge(
  userId: string,
  kind: AiChallengeKind,
  lang: Lang,
): Promise<AiChallenge> {
  const { periodStart, periodEnd } =
    kind === "daily"
      ? { periodStart: todayUtc(), periodEnd: todayUtc() }
      : (() => {
          const { start, end } = weekBoundsUtc();
          return { periodStart: start, periodEnd: end };
        })();

  const [existing] = await db
    .select()
    .from(aiChallengesTable)
    .where(
      and(
        eq(aiChallengesTable.userId, userId),
        eq(aiChallengesTable.kind, kind),
        eq(aiChallengesTable.periodStart, periodStart),
      ),
    )
    .limit(1);
  if (existing) return existing;

  const context = await buildUserAiContext(userId);
  const system = buildSystemPrompt(context, lang);
  const instruction = kind === "daily" ? buildDailyChallengeInstruction() : buildWeeklyChallengeInstruction();

  const raw = await getAiProvider().generateStructured({
    system,
    messages: [{ role: "user", content: instruction }],
    toolName: "generate_challenge",
    toolDescription: "Records the generated financial challenge for this user.",
    inputSchema: generatedChallengeJsonSchema,
    maxTokens: MAX_TOKENS,
    context,
    lang,
  });
  const challenge = generatedChallengeSchema.parse(raw);

  const [inserted] = await db
    .insert(aiChallengesTable)
    .values({
      userId,
      kind,
      title: challenge.title,
      description: challenge.description,
      targetMetric: challenge.targetMetric,
      difficulty: challenge.difficulty,
      periodStart,
      periodEnd,
    })
    .onConflictDoNothing()
    .returning();
  if (inserted) return inserted;

  // Lost a create race to a concurrent request for the same period.
  const [row] = await db
    .select()
    .from(aiChallengesTable)
    .where(
      and(
        eq(aiChallengesTable.userId, userId),
        eq(aiChallengesTable.kind, kind),
        eq(aiChallengesTable.periodStart, periodStart),
      ),
    )
    .limit(1);
  if (!row) {
    throw new HttpError(500, "Failed to generate challenge");
  }
  return row;
}
