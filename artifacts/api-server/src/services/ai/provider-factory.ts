// Single instantiation point for the configured AiProvider. Swapping
// providers later (e.g. adding an OpenAiProvider) means adding one branch
// here — no route or service ever imports a concrete provider class.
//
// Demo mode: when ANTHROPIC_API_KEY is unset, every AI feature stays fully
// functional via DemoProvider instead of the app failing to boot or every
// AI call erroring out. Setting a real key later switches this back to
// AnthropicProvider automatically — no other code changes.

import type { AiProvider } from "./ai-provider";
import { AnthropicProvider } from "./anthropic-provider";
import { DemoProvider } from "./demo-provider";
import { env } from "../../lib/env";
import { logger } from "../../lib/logger";

let instance: AiProvider | undefined;

export function getAiProvider(): AiProvider {
  if (!instance) {
    if (env.anthropicApiKey) {
      logger.info({ model: env.anthropicModel }, "AI provider: Anthropic");
      instance = new AnthropicProvider();
    } else {
      logger.warn("AI provider: Demo mode (ANTHROPIC_API_KEY not set) — AI features use generated demo content");
      instance = new DemoProvider();
    }
  }
  return instance;
}
