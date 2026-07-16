import { SignJWT, jwtVerify } from "jose";
import { env } from "./env";

const ALGORITHM = "HS256";
const secretKey = new TextEncoder().encode(env.jwtSecret);

export interface AuthTokenPayload {
  /** User id. */
  sub: string;
  /** Session id — looked up against the sessions table so it can be revoked. */
  sid: string;
}

export async function signAuthToken(
  payload: AuthTokenPayload,
  expiresInSeconds: number,
): Promise<string> {
  return new SignJWT({ sid: payload.sid })
    .setProtectedHeader({ alg: ALGORITHM })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + expiresInSeconds)
    .sign(secretKey);
}

/**
 * Returns the payload if the token is valid and unexpired, otherwise null.
 * Any verification failure (bad signature, expired, malformed) is treated
 * as "not authenticated" rather than a distinct error case.
 */
export async function verifyAuthToken(token: string): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey, { algorithms: [ALGORITHM] });
    if (typeof payload.sub !== "string" || typeof payload["sid"] !== "string") {
      return null;
    }
    return { sub: payload.sub, sid: payload["sid"] };
  } catch {
    return null;
  }
}
