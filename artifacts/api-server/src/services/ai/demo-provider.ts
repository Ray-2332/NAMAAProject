// Drop-in AiProvider used when ANTHROPIC_API_KEY is unset (see
// provider-factory.ts). Same interface, same async shape, same latency feel
// as AnthropicProvider — every route and service is identical either way.
// All content comes from demo-content.ts, grounded in the real AiUserContext.

import { HttpError } from "../../lib/http-error";
import type { AiProvider, GenerateTextParams, GenerateStructuredParams } from "./ai-provider";
import { COACHING_CHECK_IN_PROMPT } from "./prompts";
import {
  generateDemoChatReply,
  generateDemoCoachingMessage,
  generateDemoInsights,
  generateDemoRecommendations,
  generateDemoChallenge,
} from "./demo-content";

// Real inference has real latency — matching it roughly keeps the frontend's
// "thinking" animation and loading states meaningfully exercised in demo mode.
const MIN_LATENCY_MS = 500;
const MAX_LATENCY_MS = 1600;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function simulateLatency(): Promise<void> {
  return sleep(MIN_LATENCY_MS + Math.random() * (MAX_LATENCY_MS - MIN_LATENCY_MS));
}

export class DemoProvider implements AiProvider {
  async generateText({ messages, context, lang }: GenerateTextParams): Promise<string> {
    await simulateLatency();
    if (!context) {
      throw new HttpError(500, "Demo AI provider requires context");
    }
    const effectiveLang = lang ?? "en";
    const lastMessage = messages[messages.length - 1];

    if (lastMessage?.content === COACHING_CHECK_IN_PROMPT) {
      return generateDemoCoachingMessage(context, effectiveLang);
    }
    return generateDemoChatReply(lastMessage?.content ?? "", context, effectiveLang);
  }

  async generateStructured({ toolName, context, lang }: GenerateStructuredParams): Promise<unknown> {
    await simulateLatency();
    if (!context) {
      throw new HttpError(500, "Demo AI provider requires context");
    }
    const effectiveLang = lang ?? "en";

    switch (toolName) {
      case "generate_insights":
        return generateDemoInsights(context, effectiveLang);
      case "generate_recommendations":
        return generateDemoRecommendations(context, effectiveLang);
      case "generate_challenge":
        return generateDemoChallenge(context, effectiveLang);
      default:
        throw new HttpError(500, `Demo AI provider has no handler for tool "${toolName}"`);
    }
  }
}
