// XP/level curve and score/balance clamping — all in one place so game
// balance is easy to tune later without hunting through service code.
//
// XP is a pure progression counter: every completed challenge awards at
// least BASE_XP, plus a bonus for good decisions. It never decreases —
// `score` (below) is the metric that reflects decision quality and can go
// up or down.

export const BASE_XP_PER_DECISION = 10;
export const XP_PER_LEVEL = 100;

export const SCORE_MIN = 0;
export const SCORE_MAX = 1000;
export const BALANCE_MIN = 0;

export function xpForChoice(scoreDiff: number): number {
  return BASE_XP_PER_DECISION + Math.max(0, scoreDiff);
}

export function levelForXp(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function xpToNextLevel(xp: number): number {
  return XP_PER_LEVEL - (xp % XP_PER_LEVEL);
}

export function clampScore(score: number): number {
  return Math.max(SCORE_MIN, Math.min(SCORE_MAX, score));
}

export function clampBalance(balance: number): number {
  return Math.max(BALANCE_MIN, balance);
}

// Journey stage — derived from level, never stored, so it can't drift out
// of sync with the XP/level it's a function of.
export const JOURNEY_STAGES = ["beginning", "growth", "commitment", "achievement"] as const;
export type JourneyStage = (typeof JOURNEY_STAGES)[number];

export function stageForLevel(level: number): JourneyStage {
  if (level >= 13) return "achievement";
  if (level >= 8) return "commitment";
  if (level >= 4) return "growth";
  return "beginning";
}
