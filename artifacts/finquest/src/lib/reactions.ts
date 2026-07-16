// Maps the backend's structured coach-reaction codes (Phase 2/3 — see
// artifacts/api-server/src/services/coach-reaction.ts) to display copy.
// The backend intentionally returns codes, not strings, so this mapping —
// not a new backend deploy — is what changes when the copy needs a tweak.

import type { ReactionCode } from '@workspace/api-client-react';

interface Bi { en: string; ar: string; }

export const REACTION_COPY: Record<ReactionCode, { emoji: string; headline: Bi; sub: Bi }> = {
  repeated_impulse: {
    emoji: '👀',
    headline: { en: "You've fallen for this before", ar: 'طحيت بنفس الفخ قبل كذا' },
    sub: { en: 'Clear pattern. Let\'s work on this one together 💪', ar: 'نمط واضح. يلا نشتغل عليه سوا 💪' },
  },
  restraint_streak: {
    emoji: '🔥',
    headline: { en: 'Disciplined calls in a row!', ar: 'قرارات منضبطة ورا بعض!' },
    sub: { en: 'This is how wealth gets built quietly.', ar: 'كذا تُبنى الثروة بهدوء.' },
  },
  social_pressure_impulse: {
    emoji: '🫠',
    headline: { en: 'You spend more with friends around', ar: 'تصرف أكثر مع الربع' },
    sub: { en: 'Not wrong to enjoy — just stay aware.', ar: 'مو غلط تستمتع، بس خلّك واعي.' },
  },
  emotional_impulse: {
    emoji: '💔',
    headline: { en: "Mood-driven buy. Let's pause and breathe.", ar: 'شريت على المود — خذ نفس.' },
    sub: { en: "Money won't fix the mood.", ar: 'الفلوس ما تصلّح المود.' },
  },
  late_night_impulse: {
    emoji: '🌙',
    headline: { en: 'Late-night decisions usually bite by morning.', ar: 'قرارات الليل تعضّك الصبح.' },
    sub: { en: 'Try: no purchases past midnight.', ar: 'جرّب قاعدة: ما في شراء بعد نص الليل.' },
  },
  goal_protected: {
    emoji: '🛡️',
    headline: { en: 'You protected your goal under pressure 🔥', ar: 'حميت هدفك حتى مع الضغط 🔥' },
    sub: { en: 'This is what financial maturity looks like.', ar: 'هذا اللي يسمّونه نضج مالي.' },
  },
  smart_compromise: {
    emoji: '🧠',
    headline: { en: 'Smart middle ground — you won both sides.', ar: 'حل وسط ذكي — كسبت من الطرفين.' },
    sub: { en: "You don't have to pick between fun and awareness.", ar: 'مو لازم تختار بين الونّاسة والوعي.' },
  },
  saving_growth: {
    emoji: '📈',
    headline: { en: 'Builder move. Future-you is grateful.', ar: 'حركة بنّاءة. نفسك بعد سنين بيشكرك.' },
    sub: { en: 'Quiet discipline is the loudest investment.', ar: 'الانضباط بهدوء أقوى استثمار.' },
  },
  impulse_generic: {
    emoji: '😬',
    headline: { en: 'Your wallet just sighed.', ar: 'المحفظة صرخت بصمت.' },
    sub: { en: "No big deal. We learn and move.", ar: 'ما صار شي. نتعلّم ونكمّل.' },
  },
  neutral: {
    emoji: '🧠',
    headline: { en: "Reasonable call. Let's see what's next.", ar: 'قرار مقبول. يلا نشوف اللي بعده.' },
    sub: { en: 'Every choice reveals a pattern.', ar: 'كل خيار يكشف لي نمط.' },
  },
};
