import React, { createContext, useContext, useState, ReactNode } from 'react';

type Personality = '👑 Queen of Saving' | '❤️ Emotional Spender' | '⚖️ Balanced Boss' | '🚀 YOLO Buyer' | null;

interface AppState {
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
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [personality, setPersonality] = useState<Personality>(null);
  const [virtualBalance, setVirtualBalance] = useState(1500);
  const [level, setLevel] = useState(2);
  const [xp, setXp] = useState(60);
  const [score, setScore] = useState(740);
  const [streak, setStreak] = useState(7);
  const [realModeUnlocked, setRealModeUnlocked] = useState(false);
  const [lastDecisionScore, setLastDecisionScore] = useState(0);
  const [xpGained, setXpGained] = useState(0);

  return (
    <AppContext.Provider value={{
      personality, setPersonality,
      virtualBalance, setVirtualBalance,
      level, setLevel,
      xp, setXp,
      score, setScore,
      streak, setStreak,
      realModeUnlocked, setRealModeUnlocked,
      lastDecisionScore, setLastDecisionScore,
      xpGained, setXpGained
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
}
