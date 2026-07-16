// Provider-agnostic interface. Routes and business logic depend only on
// this — never on the Anthropic SDK or any provider-specific type — so a
// future non-Anthropic provider is a new class behind provider-factory.ts,
// not a rewrite of every call site.

import type { AiUserContext } from "./context";

export type AiLang = "en" | "ar";

export interface AiChatMessage {
  role: "user" | "assistant";
  content: string;
}

// `context`/`lang` carry the same grounding data already baked into `system`
// as a rendered string, structured. A real LLM provider (Anthropic) ignores
// both — everything it needs is already in the prompt text. The demo
// provider uses them directly instead of parsing prose back out of `system`.
export interface GenerateTextParams {
  system: string;
  messages: AiChatMessage[];
  maxTokens?: number;
  context?: AiUserContext;
  lang?: AiLang;
}

/**
 * JSON Schema for a tool's input, kept to basic types/enum/required —
 * numeric/string-length constraints aren't supported by strict tool use.
 * `type: "object"` is a literal (not just `string`) because the Anthropic
 * SDK's own Tool.InputSchema type requires that exact literal.
 */
export interface JsonSchemaObject {
  type: "object";
  properties: Record<string, unknown>;
  required?: string[];
  additionalProperties?: boolean;
  // Matches the Anthropic SDK's Tool.InputSchema index signature — required
  // for structural assignability, not because extra keys are expected.
  [key: string]: unknown;
}

export interface GenerateStructuredParams {
  system: string;
  messages: AiChatMessage[];
  /** Name of the forced tool call — describes the shape being requested. */
  toolName: string;
  toolDescription: string;
  inputSchema: JsonSchemaObject;
  maxTokens?: number;
  context?: AiUserContext;
  lang?: AiLang;
}

export interface AiProvider {
  /** Free-form text generation — chat replies, coaching messages. */
  generateText(params: GenerateTextParams): Promise<string>;
  /** Forces a structured JSON response matching inputSchema via tool-use. */
  generateStructured(params: GenerateStructuredParams): Promise<unknown>;
}
