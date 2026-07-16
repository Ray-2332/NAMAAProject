import { pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";

// One row per unlocked achievement per user. `achievementCode` refers to the
// static catalog in api-server (services/achievements-catalog.ts) — unlocking
// is computed server-side from real progress/decision/habit stats and
// inserted here so the unlock timestamp and reward-claim state persist and
// can't drift or be re-derived differently across reads. claimedAt is null
// until the user opens the reward box for it.
export const userAchievementsTable = pgTable(
  "user_achievements",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    achievementCode: text("achievement_code").notNull(),
    unlockedAt: timestamp("unlocked_at", { withTimezone: true }).notNull().defaultNow(),
    claimedAt: timestamp("claimed_at", { withTimezone: true }),
  },
  (table) => [
    uniqueIndex("user_achievements_user_code_idx").on(table.userId, table.achievementCode),
  ],
);

export const insertUserAchievementSchema = createInsertSchema(userAchievementsTable).omit({
  id: true,
  unlockedAt: true,
});
export const selectUserAchievementSchema = createSelectSchema(userAchievementsTable);

export type InsertUserAchievement = typeof userAchievementsTable.$inferInsert;
export type UserAchievement = typeof userAchievementsTable.$inferSelect;
