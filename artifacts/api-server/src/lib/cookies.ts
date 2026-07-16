import type { Response } from "express";
import { env } from "./env";

export const SESSION_COOKIE_NAME = "namaa_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

// Centralized so every route sets/clears the cookie with identical, correct
// flags — httpOnly (no JS access), secure (HTTPS only in production),
// sameSite (CSRF mitigation for cross-site requests).
function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: "lax" as const,
    path: "/",
  };
}

export function setAuthCookie(res: Response, token: string): void {
  res.cookie(SESSION_COOKIE_NAME, token, {
    ...cookieOptions(),
    maxAge: SESSION_TTL_SECONDS * 1000,
  });
}

export function clearAuthCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE_NAME, cookieOptions());
}
