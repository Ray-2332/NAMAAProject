import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import { Decision, BehaviorProfile, computeProfile } from './coach';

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
  decisionHistory: Decision[];
  addDecision: (d: Decision) => void;
  resetHistory: () => void;
  profile: BehaviorProfile;
}

const AppContext = createContext<AppState | undefined>(undefined);

const HISTORY_KEY = 'fq-history';

function loadHistory(): Decision[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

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
  const [decisionHistory, setDecisionHistory] = useState<Decision[]>(() => loadHistory());

  useEffect(() => {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(decisionHistory)); } catch { /* ignore */ }
  }, [decisionHistory]);

  const addDecision = useCallback((d: Decision) => {
    setDecisionHistory(prev => [...prev, d].slice(-50));
  }, []);

  const resetHistory = useCallback(() => setDecisionHistory([]), []);

  const profile = useMemo(() => computeProfile(decisionHistory), [decisionHistory]);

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
      xpGained, setXpGained,
      decisionHistory, addDecision, resetHistory,
      profile,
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
