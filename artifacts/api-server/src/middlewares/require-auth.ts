import type { NextFunction, Request, Response } from "express";
import { eq } from "drizzle-orm";
import { db, sessionsTable, usersTable, type PublicUser, toPublicUser } from "@workspace/db";
import { verifyAuthToken } from "../lib/jwt";
import { SESSION_COOKIE_NAME } from "../lib/cookies";
import { HttpError } from "../lib/http-error";

declare global {
  namespace Express {
    interface Request {
      user?: PublicUser;
      sessionId?: string;
    }
  }
}

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
    if (!token) {
      throw new HttpError(401, "Not authenticated");
    }

    const payload = await verifyAuthToken(token);
    if (!payload) {
      throw new HttpError(401, "Not authenticated");
    }

    // Look up the session in the DB (not just the JWT signature) so a
    // logged-out or revoked session is rejected even if the token itself
    // hasn't expired yet.
    const [session] = await db
      .select()
      .from(sessionsTable)
      .where(eq(sessionsTable.id, payload.sid))
      .limit(1);

    if (!session || session.userId !== payload.sub || session.expiresAt < new Date()) {
      throw new HttpError(401, "Not authenticated");
    }

    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, payload.sub))
      .limit(1);

    if (!user) {
      throw new HttpError(401, "Not authenticated");
    }

    req.user = toPublicUser(user);
    req.sessionId = session.id;
    next();
  } catch (err) {
    next(err);
  }
}
