import { pgTable, text, integer, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";

// Append-only XP ledger. The unique (sourceType, sourceId) index is the
// idempotency guarantee: awarding XP twice for the same decision (retry,
// bug, concurrent request) fails at the DB level instead of double-crediting.
export const xpEventsTable = pgTable(
  "xp_events",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    amount: integer("amount").notNull(),
    reason: text("reason").notNull(),
    sourceType: text("source_type").notNull(),
    sourceId: text("source_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("xp_events_source_unique_idx").on(table.sourceType, table.sourceId),
  ],
);

export const insertXpEventSchema = createInsertSchema(xpEventsTable).omit({
  id: true,
  createdAt: true,
});
export const selectXpEventSchema = createSelectSchema(xpEventsTable);

export type InsertXpEvent = typeof xpEventsTable.$inferInsert;
export type XpEvent = typeof xpEventsTable.$inferSelect;
