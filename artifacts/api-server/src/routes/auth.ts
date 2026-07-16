import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";
import { db, usersTable, sessionsTable, toPublicUser } from "@workspace/db";
import { hashPassword, verifyPassword } from "../lib/password";
import { signAuthToken } from "../lib/jwt";
import { setAuthCookie, clearAuthCookie, SESSION_TTL_SECONDS } from "../lib/cookies";
import { HttpError } from "../lib/http-error";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

// .trim() before .email() so incidental whitespace doesn't fail validation;
// .transform() lowercases afterward so lookups/uniqueness are case-insensitive.
const emailSchema = z
  .string()
  .trim()
  .max(255)
  .email()
  .transform((value) => value.toLowerCase());

const signupSchema = z.object({
  email: emailSchema,
  password: z.string().min(8).max(128),
});

const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
});

async function createSessionAndSetCookie(
  res: Parameters<typeof setAuthCookie>[0],
  userId: string,
) {
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);
  const [session] = await db
    .insert(sessionsTable)
    .values({ userId, expiresAt })
    .returning();
  if (!session) {
    throw new HttpError(500, "Failed to create session");
  }

  const token = await signAuthToken({ sub: userId, sid: session.id }, SESSION_TTL_SECONDS);
  setAuthCookie(res, token);
}

router.post("/auth/signup", async (req, res, next) => {
  try {
    const { email, password } = signupSchema.parse(req.body);

    const [existing] = await db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);
    if (existing) {
      throw new HttpError(409, "Email already registered");
    }

    const passwordHash = await hashPassword(password);
    const [user] = await db
      .insert(usersTable)
      .values({ email, passwordHash })
      .returning();
    if (!user) {
      throw new HttpError(500, "Failed to create account");
    }

    await createSessionAndSetCookie(res, user.id);
    res.status(201).json(toPublicUser(user));
  } catch (err) {
    next(err);
  }
});

router.post("/auth/login", async (req, res, next) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    // Same generic message whether the email is unknown or the password is
    // wrong — don't reveal which one it was.
    if (!user || !(await verifyPassword(user.passwordHash, password))) {
      throw new HttpError(401, "Invalid email or password");
    }

    await createSessionAndSetCookie(res, user.id);
    res.status(200).json(toPublicUser(user));
  } catch (err) {
    next(err);
  }
});

router.post("/auth/logout", requireAuth, async (req, res, next) => {
  try {
    if (req.sessionId) {
      await db.delete(sessionsTable).where(eq(sessionsTable.id, req.sessionId));
    }
    clearAuthCookie(res);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.get("/auth/me", requireAuth, (req, res) => {
  res.status(200).json(req.user);
});

export default router;
