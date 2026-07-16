import { buildUserAiContext } from "./context";
import { getRecentMessages, appendMessage } from "./conversation-service";
import { getAiProvider } from "./provider-factory";
import {
  buildSystemPrompt,
  COACHING_CHECK_IN_PROMPT,
  buildInsightsInstruction,
  buildRecommendationsInstruction,
  type Lang,
} from "./prompts";
import { insightsJsonSchema, insightsSchema, recommendationsJsonSchema, recommendationsSchema } from "./schemas";
import type { Insights, Recommendations } from "./schemas";
import type { AiChatMessage } from "./ai-provider";

const CHAT_MAX_TOKENS = 1024;
const COACHING_MAX_TOKENS = 512;
const INSIGHTS_MAX_TOKENS = 768;
const RECOMMENDATIONS_MAX_TOKENS = 768;

async function historyAsMessages(userId: string): Promise<AiChatMessage[]> {
  const history = await getRecentMessages(userId);
  return history.map((m) => ({ role: m.role, content: m.content }));
}

export async function chat(userId: string, message: string, lang: Lang): Promise<string> {
  const [context, priorMessages] = await Promise.all([
    buildUserAiContext(userId),
    historyAsMessages(userId),
  ]);
  const system = buildSystemPrompt(context, lang);
  const reply = await getAiProvider().generateText({
    system,
    messages: [...priorMessages, { role: "user", content: message }],
    maxTokens: CHAT_MAX_TOKENS,
    context,
    lang,
  });

  await appendMessage(userId, "user", message);
  await appendMessage(userId, "assistant", reply);
  return reply;
}

export async function coachingCheckIn(userId: string, lang: Lang): Promise<string> {
  const [context, priorMessages] = await Promise.all([
    buildUserAiContext(userId),
    historyAsMessages(userId),
  ]);
  const system = buildSystemPrompt(context, lang);
  const reply = await getAiProvider().generateText({
    system,
    messages: [...priorMessages, { role: "user", content: COACHING_CHECK_IN_PROMPT }],
    maxTokens: COACHING_MAX_TOKENS,
    context,
    lang,
  });

  await appendMessage(userId, "user", COACHING_CHECK_IN_PROMPT);
  await appendMessage(userId, "assistant", reply);
  return reply;
}

export async function getInsights(userId: string, lang: Lang): Promise<Insights> {
  const context = await buildUserAiContext(userId);
  const system = buildSystemPrompt(context, lang);
  const raw = await getAiProvider().generateStructured({
    system,
    messages: [{ role: "user", content: buildInsightsInstruction() }],
    toolName: "generate_insights",
    toolDescription: "Records the generated financial insights for this user.",
    inputSchema: insightsJsonSchema,
    maxTokens: INSIGHTS_MAX_TOKENS,
    context,
    lang,
  });
  return insightsSchema.parse(raw);
}

export async function getRecommendations(userId: string, lang: Lang): Promise<Recommendations> {
  const context = await buildUserAiContext(userId);
  const system = buildSystemPrompt(context, lang);
  const raw = await getAiProvider().generateStructured({
    system,
    messages: [{ role: "user", content: buildRecommendationsInstruction() }],
    toolName: "generate_recommendations",
    toolDescription: "Records the generated action recommendations for this user.",
    inputSchema: recommendationsJsonSchema,
    maxTokens: RECOMMENDATIONS_MAX_TOKENS,
    context,
    lang,
  });
  return recommendationsSchema.parse(raw);
}
