// The ONLY file in this codebase that imports the Anthropic SDK or reads
// ANTHROPIC_API_KEY. Everything else depends on the AiProvider interface.

import Anthropic from "@anthropic-ai/sdk";
import { env } from "../../lib/env";
import { HttpError } from "../../lib/http-error";
import type {
  AiProvider,
  GenerateTextParams,
  GenerateStructuredParams,
} from "./ai-provider";

const DEFAULT_MAX_TOKENS = 1024;

export class AnthropicProvider implements AiProvider {
  private readonly client: Anthropic;

  constructor() {
    // provider-factory.ts only ever constructs this class when the key is
    // present — this guard exists so a future call site can't silently get
    // an unauthenticated client.
    if (!env.anthropicApiKey) {
      throw new Error("AnthropicProvider constructed without ANTHROPIC_API_KEY set.");
    }
    this.client = new Anthropic({ apiKey: env.anthropicApiKey });
  }

  async generateText({ system, messages, maxTokens }: GenerateTextParams): Promise<string> {
    const response = await this.client.messages.create({
      model: env.anthropicModel,
      max_tokens: maxTokens ?? DEFAULT_MAX_TOKENS,
      system,
      messages,
    });

    const textBlock = response.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      throw new HttpError(502, "AI provider returned no text response");
    }
    return textBlock.text;
  }

  async generateStructured({
    system,
    messages,
    toolName,
    toolDescription,
    inputSchema,
    maxTokens,
  }: GenerateStructuredParams): Promise<unknown> {
    const response = await this.client.messages.create({
      model: env.anthropicModel,
      max_tokens: maxTokens ?? DEFAULT_MAX_TOKENS,
      system,
      messages,
      tools: [
        {
          name: toolName,
          description: toolDescription,
          input_schema: inputSchema,
          strict: true,
        },
      ],
      tool_choice: { type: "tool", name: toolName },
    });

    const toolUseBlock = response.content.find((block) => block.type === "tool_use");
    if (!toolUseBlock || toolUseBlock.type !== "tool_use") {
      throw new HttpError(502, "AI provider did not return the requested structured output");
    }
    return toolUseBlock.input;
  }
}
