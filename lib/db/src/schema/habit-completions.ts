import { pgTable, text, date, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";

// One row per habit checked off per calendar day. The unique (userId,
// habitCode, date) index is the idempotency guarantee — completing the same
// habit twice in one day fails at the DB level instead of double-awarding XP.
export const habitCompletionsTable = pgTable(
  "habit_completions",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    habitCode: text("habit_code").notNull(),
    date: date("date").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("habit_completions_user_habit_date_idx").on(
      table.userId,
      table.habitCode,
      table.date,
    ),
  ],
);

export const insertHabitCompletionSchema = createInsertSchema(habitCompletionsTable).omit({
  id: true,
  createdAt: true,
});
export const selectHabitCompletionSchema = createSelectSchema(habitCompletionsTable);

export type InsertHabitCompletion = typeof habitCompletionsTable.$inferInsert;
export type HabitCompletion = typeof habitCompletionsTable.$inferSelect;
