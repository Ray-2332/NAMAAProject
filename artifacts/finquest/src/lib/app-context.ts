import { createContext, useContext } from 'react';
import type { Decision, BehaviorProfile } from './coach';

export type Personality =
  | '👑 Queen of Saving'
  | '❤️ Emotional Spender'
  | '⚖️ Balanced Boss'
  | '🚀 YOLO Buyer'
  | null;

export interface AppState {
  personality: Personality;
  setPersonality: (p: Personality) => void;
  virtualBalance: number;
  setVirtualBalance: (b: number | ((prev: number) => number)) => void;
  level: number;
  setLevel: (l: number) => void;
  xp: number;
  setXp: (xp: number | ((prev: number) => number)) => void;
  score: number;
  setScore: (s: number | ((prev: number) => number)) => void;
  streak: number;
  setStreak: (s: number) => void;
  realModeUnlocked: boolean;
  setRealModeUnlocked: (u: boolean) => void;
  lastDecisionScore: number;
  setLastDecisionScore: (n: number) => void;
  xpGained: number;
  setXpGained: (n: number) => void;
  decisionHistory: Decision[];
  addDecision: (d: Decision) => void;
  resetHistory: () => void;
  profile: BehaviorProfile;
}

export const AppContext = createContext<AppState | undefined>(undefined);

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
}
