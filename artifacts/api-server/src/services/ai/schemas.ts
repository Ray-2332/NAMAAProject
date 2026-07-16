// Structured-output contracts for the AI endpoints. Each shape has two
// definitions that must stay in sync: a hand-written JSON Schema (for the
// Anthropic forced tool-use call — kept to basic types/enum/required since
// strict tool use rejects numeric/string-length constraints) and a zod
// schema (to validate the model's response before it ever reaches a route).

import { z } from "zod/v4";
import type { JsonSchemaObject } from "./ai-provider";

export const TARGET_METRICS = [
  "reduce_impulse_spending",
  "increase_saving",
  "protect_goals",
  "reduce_social_spending",
  "reduce_emotional_spending",
  "build_streak",
] as const;

export const CHALLENGE_DIFFICULTIES = ["easy", "medium", "hard"] as const;

export const generatedChallengeJsonSchema: JsonSchemaObject = {
  type: "object",
  properties: {
    title: { type: "string" },
    description: { type: "string" },
    targetMetric: { type: "string", enum: TARGET_METRICS },
    difficulty: { type: "string", enum: CHALLENGE_DIFFICULTIES },
  },
  required: ["title", "description", "targetMetric", "difficulty"],
  additionalProperties: false,
};

export const generatedChallengeSchema = z.object({
  title: z.string(),
  description: z.string(),
  targetMetric: z.enum(TARGET_METRICS),
  difficulty: z.enum(CHALLENGE_DIFFICULTIES),
});
export type GeneratedChallenge = z.infer<typeof generatedChallengeSchema>;

export const INSIGHT_SEVERITIES = ["good", "watch", "risk"] as const;

export const insightsJsonSchema: JsonSchemaObject = {
  type: "object",
  properties: {
    insights: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          message: { type: "string" },
          severity: { type: "string", enum: INSIGHT_SEVERITIES },
        },
        required: ["title", "message", "severity"],
        additionalProperties: false,
      },
    },
  },
  required: ["insights"],
  additionalProperties: false,
};

export const insightsSchema = z.object({
  insights: z.array(
    z.object({
      title: z.string(),
      message: z.string(),
      severity: z.enum(INSIGHT_SEVERITIES),
    }),
  ),
});
export type Insights = z.infer<typeof insightsSchema>;

export const recommendationsJsonSchema: JsonSchemaObject = {
  type: "object",
  properties: {
    recommendations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          action: { type: "string" },
          reason: { type: "string" },
        },
        required: ["title", "action", "reason"],
        additionalProperties: false,
      },
    },
  },
  required: ["recommendations"],
  additionalProperties: false,
};

export const recommendationsSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string(),
      action: z.string(),
      reason: z.string(),
    }),
  ),
});
export type Recommendations = z.infer<typeof recommendationsSchema>;
