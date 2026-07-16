import { desc, eq } from "drizzle-orm";
import { db, aiMessagesTable, type AiMessage, type AiMessageRole } from "@workspace/db";

const HISTORY_LIMIT = 20;

/** Oldest-first, ready to pass directly as the Anthropic `messages` array. */
export async function getRecentMessages(userId: string): Promise<AiMessage[]> {
  const rows = await db
    .select()
    .from(aiMessagesTable)
    .where(eq(aiMessagesTable.userId, userId))
    .orderBy(desc(aiMessagesTable.createdAt))
    .limit(HISTORY_LIMIT);
  return rows.reverse();
}

export async function appendMessage(
  userId: string,
  role: AiMessageRole,
  content: string,
): Promise<void> {
  await db.insert(aiMessagesTable).values({ userId, role, content });
}
