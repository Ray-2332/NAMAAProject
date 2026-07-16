import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../lib/http-error";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 20;

// In-memory per-user sliding window. AI calls cost real money per request,
// so this is a basic cost/abuse safeguard — adequate for a single-instance
// deployment. A multi-instance deployment would need a shared store (e.g.
// Redis) since this doesn't coordinate across processes.
const requestLog = new Map<string, number[]>();

export function aiRateLimit(req: Request, _res: Response, next: NextFunction) {
  const userId = req.user?.id;
  if (!userId) {
    next(new HttpError(401, "Not authenticated"));
    return;
  }

  const now = Date.now();
  const recent = (requestLog.get(userId) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    next(new HttpError(429, "Too many AI requests — please wait a few minutes and try again."));
    return;
  }

  recent.push(now);
  requestLog.set(userId, recent);
  next();
}
