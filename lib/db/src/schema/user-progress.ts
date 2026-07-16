import { pgTable, text, integer, date, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";

export const STARTING_VIRTUAL_BALANCE = 1500;
export const STARTING_SCORE = 700;

// The 6 financial journeys a user is classified into after onboarding.
// Set once via PUT /progress/journey; everything else about a "journey"
// (stage, completion) is derived from xp/level, not stored.
export const JOURNEYS = [
  "savings",
  "spending_control",
  "budget_management",
  "financial_awareness",
  "goal_achievement",
  "beginner_investor",
] as const;
export type Journey = (typeof JOURNEYS)[number];

// One row per user — the fast-read materialized summary. xp_events is the
// ledger of record; this table is kept in sync with it inside the same
// transaction as every award, never written to independently.
export const userProgressTable = pgTable("user_progress", {
  userId: text("user_id")
    .primaryKey()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastActivityDate: date("last_activity_date"),
  virtualBalance: integer("virtual_balance").notNull().default(STARTING_VIRTUAL_BALANCE),
  score: integer("score").notNull().default(STARTING_SCORE),
  journey: text("journey").$type<Journey>(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertUserProgressSchema = createInsertSchema(userProgressTable).omit({
  updatedAt: true,
});
export const selectUserProgressSchema = createSelectSchema(userProgressTable);

export type InsertUserProgress = typeof userProgressTable.$inferInsert;
export type UserProgress = typeof userProgressTable.$inferSelect;
