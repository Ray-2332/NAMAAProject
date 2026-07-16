import { pgTable, text, date, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";

export const AI_CHALLENGE_KINDS = ["daily", "weekly"] as const;
export type AiChallengeKind = (typeof AI_CHALLENGE_KINDS)[number];

export const AI_CHALLENGE_DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type AiChallengeDifficulty = (typeof AI_CHALLENGE_DIFFICULTIES)[number];

export const AI_CHALLENGE_STATUSES = ["active", "completed", "missed"] as const;
export type AiChallengeStatus = (typeof AI_CHALLENGE_STATUSES)[number];

// AI-curated goal/habit challenges (e.g. "skip food delivery for 3 days") —
// distinct from the Phase 2 scenario-decision challenges. The unique
// (userId, kind, periodStart) constraint makes "get today's/this week's
// challenge" idempotent, so repeated calls within a period never re-invoke
// the model and never re-bill an API call.
export const aiChallengesTable = pgTable(
  "ai_challenges",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    kind: text("kind").notNull().$type<AiChallengeKind>(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    targetMetric: text("target_metric").notNull(),
    difficulty: text("difficulty").notNull().$type<AiChallengeDifficulty>(),
    periodStart: date("period_start").notNull(),
    periodEnd: date("period_end").notNull(),
    status: text("status").notNull().default("active").$type<AiChallengeStatus>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("ai_challenges_user_kind_period_unique_idx").on(
      table.userId,
      table.kind,
      table.periodStart,
    ),
  ],
);

export const insertAiChallengeSchema = createInsertSchema(aiChallengesTable).omit({
  id: true,
  createdAt: true,
});
export const selectAiChallengeSchema = createSelectSchema(aiChallengesTable);

export type InsertAiChallenge = typeof aiChallengesTable.$inferInsert;
export type AiChallenge = typeof aiChallengesTable.$inferSelect;
