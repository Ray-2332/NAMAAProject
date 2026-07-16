import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { usersTable } from "./users";

export const AI_MESSAGE_ROLES = ["user", "assistant"] as const;
export type AiMessageRole = (typeof AI_MESSAGE_ROLES)[number];

// One continuous conversation thread per user (not multiple named chats) —
// this is what lets the AI assistant "remember the user's journey" across
// calls: each request's context includes the tail of this log.
export const aiMessagesTable = pgTable(
  "ai_messages",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    role: text("role").notNull().$type<AiMessageRole>(),
    content: text("content").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("ai_messages_user_created_idx").on(table.userId, table.createdAt)],
);

export const insertAiMessageSchema = createInsertSchema(aiMessagesTable).omit({
  id: true,
  createdAt: true,
});
export const selectAiMessageSchema = createSelectSchema(aiMessagesTable);

export type InsertAiMessage = typeof aiMessagesTable.$inferInsert;
export type AiMessage = typeof aiMessagesTable.$inferSelect;
