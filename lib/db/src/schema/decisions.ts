import { pgTable, text, integer, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";
import { challengeInstancesTable } from "./challenge-instances";

// One resolved decision per challenge instance — the unique() on
// challengeInstanceId is a DB-level guarantee that a challenge can only ever
// be resolved once, even under concurrent duplicate submissions.
export const decisionsTable = pgTable(
  "decisions",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    challengeInstanceId: text("challenge_instance_id")
      .notNull()
      .unique()
      .references(() => challengeInstancesTable.id, { onDelete: "cascade" }),
    scenarioId: text("scenario_id").notNull(),
    choiceId: integer("choice_id").notNull(),
    category: text("category").notNull(),
    tags: jsonb("tags").notNull().$type<string[]>(),
    balanceDiff: integer("balance_diff").notNull(),
    scoreDiff: integer("score_diff").notNull(),
    xpAwarded: integer("xp_awarded").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("decisions_user_created_idx").on(table.userId, table.createdAt)],
);

export const insertDecisionSchema = createInsertSchema(decisionsTable).omit({
  id: true,
  createdAt: true,
});
export const selectDecisionSchema = createSelectSchema(decisionsTable);

export type InsertDecision = typeof decisionsTable.$inferInsert;
export type Decision = typeof decisionsTable.$inferSelect;
