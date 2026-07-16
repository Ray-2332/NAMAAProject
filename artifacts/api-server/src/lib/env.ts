// Central place for reading and validating process.env. Fail fast at boot
// with a clear error instead of surfacing "undefined" deep in request handling.

export interface Env {
  nodeEnv: "development" | "production" | "test";
  isProduction: boolean;
  port: number;
  jwtSecret: string;
  /** Origins allowed to make credentialed (cookie-carrying) requests. */
  corsOrigins: string[];
  /**
   * Never sent to or read by the frontend — only anthropic-provider.ts
   * touches this. Null when unset, in which case provider-factory.ts falls
   * back to the demo provider instead of failing to boot.
   */
  anthropicApiKey: string | null;
  anthropicModel: string;
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} environment variable is required but was not provided.`);
  }
  return value;
}

function loadEnv(): Env {
  const nodeEnv = (process.env["NODE_ENV"] ?? "development") as Env["nodeEnv"];

  const rawPort = requireEnv("PORT");
  const port = Number(rawPort);
  if (Number.isNaN(port) || port <= 0) {
    throw new Error(`Invalid PORT value: "${rawPort}"`);
  }

  const jwtSecret = requireEnv("JWT_SECRET");
  if (jwtSecret.length < 32) {
    throw new Error(
      "JWT_SECRET must be at least 32 characters long. Generate one with: openssl rand -base64 48",
    );
  }

  const corsOrigins = (process.env["CORS_ORIGIN"] ?? "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  // Optional by design: an unset/blank key means "run in demo mode" rather
  // than a boot-time failure — see services/ai/provider-factory.ts.
  const anthropicApiKey = process.env["ANTHROPIC_API_KEY"]?.trim() || null;
  const anthropicModel = process.env["ANTHROPIC_MODEL"] ?? "claude-opus-4-8";

  return {
    nodeEnv,
    isProduction: nodeEnv === "production",
    port,
    jwtSecret,
    corsOrigins,
    anthropicApiKey,
    anthropicModel,
  };
}

export const env: Env = loadEnv();
