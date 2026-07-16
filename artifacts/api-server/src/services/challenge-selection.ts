// Adaptive next-scenario selection — ported from the client-side prototype's
// getNextScenario(). Weights scenarios toward the user's current behavioral
// weak points and respects profile-gated unlocks (e.g. crypto-fomo requires
// enough saving discipline to have been demonstrated first).

import { SCENARIOS, type Scenario } from "./scenario-content";
import type { BehaviorProfile, DecisionLike } from "./behavior-profile";

export function selectNextScenario(history: DecisionLike[], profile: BehaviorProfile): Scenario {
  const recentIds = new Set(history.slice(-3).map((d) => d.scenarioId));
  const available = SCENARIOS.filter((s) => {
    if (s.unlockedBy && (profile[s.unlockedBy.metric] as number) < s.unlockedBy.min) {
      return false;
    }
    return !recentIds.has(s.id);
  });

  if (available.length === 0) return SCENARIOS[0]!;

  const scored = available.map((s) => {
    let score = 1;
    if (profile.impulseRisk > 55 && s.triggers.includes("impulse")) score += 3;
    if (profile.socialPressure > 55 && s.triggers.includes("social")) score += 3;
    if (profile.savingDiscipline < 45 && s.triggers.includes("saving")) score += 2;
    if (profile.emotionalTrigger !== "none" && s.category === profile.emotionalTrigger) score += 4;
    if (profile.topCategory && s.category === profile.topCategory) score += 2;
    return { s, score };
  });

  const totalWeight = scored.reduce((a, b) => a + b.score, 0);
  let r = Math.random() * totalWeight;
  for (const { s, score } of scored) {
    r -= score;
    if (r <= 0) return s;
  }
  return scored[0]!.s;
}
