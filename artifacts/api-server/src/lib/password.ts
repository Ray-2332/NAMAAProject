import * as argon2 from "argon2";

// Argon2id: the current recommended default (PHC winner, resistant to both
// GPU and side-channel attacks) — preferred over bcrypt for new systems.
export function hashPassword(plainPassword: string): Promise<string> {
  return argon2.hash(plainPassword, { type: argon2.argon2id });
}

export function verifyPassword(hash: string, plainPassword: string): Promise<boolean> {
  return argon2.verify(hash, plainPassword);
}
