import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";

export const CHALLENGE_STATUSES = ["pending", "resolved", "expired"] as const;
export type ChallengeStatus = (typeof CHALLENGE_STATUSES)[number];

// A single-use, server-issued "ticket" to decide one scenario. Decisions
// must reference one of these rows (see decisions.challengeInstanceId's
// unique constraint) — that's what makes a scenario resolvable exactly once.
export const challengeInstancesTable = pgTable(
  "challenge_instances",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    scenarioId: text("scenario_id").notNull(),
    status: text("status").notNull().default("pending").$type<ChallengeStatus>(),
    issuedAt: timestamp("issued_at", { withTimezone: true }).notNull().defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  },
  (table) => [index("challenge_instances_user_status_idx").on(table.userId, table.status)],
);

export const insertChallengeInstanceSchema = createInsertSchema(challengeInstancesTable).omit({
  id: true,
  issuedAt: true,
});
export const selectChallengeInstanceSchema = createSelectSchema(challengeInstancesTable);

export type InsertChallengeInstance = typeof challengeInstancesTable.$inferInsert;
export type ChallengeInstance = typeof challengeInstancesTable.$inferSelect;
