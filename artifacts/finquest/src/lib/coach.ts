// FinQuest AI Behavioral Coach
// Generates adaptive scenarios + personalized feedback based on decision history.

export type Lang = 'en' | 'ar';

export type DecisionTag =
  | 'impulse'
  | 'restraint'
  | 'social'
  | 'emotional'
  | 'late_night'
  | 'food'
  | 'shopping'
  | 'saving'
  | 'goal_protect'
  | 'goal_risk'
  | 'smart_compromise'
  | 'investment'
  | 'family';

export type ScenarioCategory =
  | 'food'
  | 'social'
  | 'impulse'
  | 'emotional'
  | 'investment'
  | 'saving'
  | 'subscription';

interface Bi { en: string; ar: string; }

export interface Choice {
  id: number;
  text: Bi;
  balanceDiff: number;
  scoreDiff: number;
  tags: DecisionTag[];
  emoji: string;
  color: string;
}

export interface Scenario {
  id: string;
  category: ScenarioCategory;
  triggers: DecisionTag[];
  scenario: Bi;
  risk: Bi;
  choices: Choice[];
  unlockedBy?: { metric: keyof BehaviorProfile; min: number };
}

export interface Decision {
  scenarioId: string;
  choiceId: number;
  tags: DecisionTag[];
  balanceDiff: number;
  scoreDiff: number;
  category: ScenarioCategory;
  ts: number;
}

export interface BehaviorProfile {
  impulseRisk: number;       // 0-100
  socialPressure: number;    // 0-100
  goalCommitment: number;    // 0-100
  savingDiscipline: number;  // 0-100
  emotionalTrigger: 'food' | 'social' | 'shopping' | 'emotional' | 'none';
  topCategory: ScenarioCategory | null;
}

// ───────────────────────────────────────────────────────────
// SCENARIO POOL
// ───────────────────────────────────────────────────────────

export const SCENARIOS: Scenario[] = [
  {
    id: 'late-night-food',
    category: 'food',
    triggers: ['food', 'late_night', 'impulse'],
    scenario: {
      en: "It's 1AM. You're scrolling and HungerStation pops up with a 30% off deal.",
      ar: 'الساعة 1 بالليل. قاعد تتصفّح ولقيت هنقرستيشن طالع خصم 30%.',
    },
    risk: { en: 'Late-night spending zone ⏰', ar: 'منطقة صرف الليل ⏰' },
    choices: [
      { id: 1, text: { en: 'Order immediately 🍔', ar: 'أطلب على طول 🍔' },
        balanceDiff: -85, scoreDiff: -25, tags: ['impulse', 'food', 'late_night'], emoji: '🍔', color: 'border-red-500' },
      { id: 2, text: { en: 'Make something at home', ar: 'أسوّي لي شي بالبيت' },
        balanceDiff: -15, scoreDiff: +25, tags: ['restraint', 'saving'], emoji: '🥪', color: 'border-primary/60' },
      { id: 3, text: { en: 'Save the deal for tomorrow', ar: 'أحفظ العرض لباكر' },
        balanceDiff: 0, scoreDiff: +20, tags: ['restraint', 'smart_compromise'], emoji: '⏰', color: 'border-cyan-500' },
      { id: 4, text: { en: 'Close the app entirely', ar: 'أسكّر التطبيق ع طول' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect'], emoji: '📵', color: 'border-secondary/60' },
    ],
  },
  {
    id: 'friend-dinner',
    category: 'social',
    triggers: ['social', 'goal_risk'],
    scenario: {
      en: 'Your friends want to try a fancy new restaurant. Average bill: 180 SAR.',
      ar: 'ربعك يبون يجرّبون مطعم جديد فاخر. المتوسط: 180 ريال.',
    },
    risk: { en: 'Your phone goal is at risk 📱', ar: 'هدف الجوال في خطر 📱' },
    choices: [
      { id: 1, text: { en: 'Go and spend 180 SAR', ar: 'أروح وأصرف 180 ريال' },
        balanceDiff: -180, scoreDiff: -20, tags: ['social', 'impulse', 'goal_risk'], emoji: '💸', color: 'border-red-500' },
      { id: 2, text: { en: 'Suggest a cheaper place', ar: 'أقترح مكان أرخص' },
        balanceDiff: -60, scoreDiff: +15, tags: ['social', 'smart_compromise'], emoji: '🍕', color: 'border-secondary/60' },
      { id: 3, text: { en: 'Skip and save', ar: 'أعتذر وأحوّش' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect', 'saving'], emoji: '🏠', color: 'border-primary/60' },
      { id: 4, text: { en: 'Go but eat before, only get drink', ar: 'أروح بس آكل قبل وأطلب مشروب بس' },
        balanceDiff: -25, scoreDiff: +20, tags: ['social', 'smart_compromise'], emoji: '🧠', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'gadget-sale',
    category: 'impulse',
    triggers: ['shopping', 'impulse'],
    scenario: {
      en: 'A flash sale on AirPods drops to 599 SAR. Ends in 2 hours.',
      ar: 'تخفيض سريع على الإيربودز نزل لـ599 ريال. باقي ساعتين ويخلص.',
    },
    risk: { en: 'FOMO alert 🚨', ar: 'إنذار فومو 🚨' },
    choices: [
      { id: 1, text: { en: 'Buy now before it ends', ar: 'أشتري قبل ما يخلص' },
        balanceDiff: -599, scoreDiff: -30, tags: ['impulse', 'shopping', 'goal_risk'], emoji: '⚡', color: 'border-red-500' },
      { id: 2, text: { en: 'Add to wishlist, sleep on it', ar: 'أحطها بالمفضلة وأفكّر بها' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise'], emoji: '💭', color: 'border-primary/60' },
      { id: 3, text: { en: 'Check if I really need them', ar: 'أسأل نفسي: أنا فعلاً محتاجها؟' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect'], emoji: '🧐', color: 'border-secondary/60' },
      { id: 4, text: { en: 'Compare with cheaper options', ar: 'أقارن مع خيارات أرخص' },
        balanceDiff: -180, scoreDiff: +10, tags: ['shopping', 'smart_compromise'], emoji: '🔍', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'family-loan',
    category: 'social',
    triggers: ['family', 'social'],
    scenario: {
      en: 'Your cousin asks to borrow 200 SAR until next month.',
      ar: 'ابن عمك طالب يسلّفك 200 ريال لين الشهر الجاي.',
    },
    risk: { en: 'Family pressure 💜', ar: 'ضغط الأهل 💜' },
    choices: [
      { id: 1, text: { en: 'Give it without conditions', ar: 'أعطيه بدون أي شرط' },
        balanceDiff: -200, scoreDiff: -10, tags: ['social', 'family', 'goal_risk'], emoji: '💸', color: 'border-red-500' },
      { id: 2, text: { en: 'Lend half, the rest later', ar: 'أسلّفه النص والباقي بعدين' },
        balanceDiff: -100, scoreDiff: +10, tags: ['family', 'smart_compromise'], emoji: '🤝', color: 'border-secondary/60' },
      { id: 3, text: { en: 'Politely say I can\'t this month', ar: 'أعتذر بأدب، الشهر هذا ما أقدر' },
        balanceDiff: 0, scoreDiff: +20, tags: ['restraint', 'goal_protect'], emoji: '🙏', color: 'border-primary/60' },
      { id: 4, text: { en: 'Help him plan instead', ar: 'أساعده يرتّب فلوسه بدل ما أعطيه' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise', 'family'], emoji: '🧠', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'bonus-received',
    category: 'saving',
    triggers: ['saving'],
    scenario: {
      en: 'You received an unexpected 800 SAR bonus. What\'s the move?',
      ar: 'طاحت لك مكافأة ما توقعتها 800 ريال. وش السالفة؟',
    },
    risk: { en: 'Decision moment ✨', ar: 'لحظة قرار ✨' },
    choices: [
      { id: 1, text: { en: 'Splurge on something fun', ar: 'أصرفها على شي يونّسني' },
        balanceDiff: +200, scoreDiff: -15, tags: ['impulse', 'shopping'], emoji: '🛍️', color: 'border-red-500' },
      { id: 2, text: { en: 'Save it all to my goal', ar: 'أحطها كلها على هدفي' },
        balanceDiff: +800, scoreDiff: +35, tags: ['saving', 'goal_protect'], emoji: '🎯', color: 'border-primary/60' },
      { id: 3, text: { en: '50/50 — half save, half enjoy', ar: 'نص أحوّش ونص أستمتع' },
        balanceDiff: +400, scoreDiff: +25, tags: ['smart_compromise', 'saving'], emoji: '⚖️', color: 'border-secondary/60' },
      { id: 4, text: { en: 'Try a small investment', ar: 'أجرّب استثمار صغير' },
        balanceDiff: +800, scoreDiff: +30, tags: ['investment', 'saving'], emoji: '📈', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'subscription-renew',
    category: 'subscription',
    triggers: ['shopping'],
    scenario: {
      en: 'Netflix is renewing tomorrow — 56 SAR. You barely watched it this month.',
      ar: 'نتفلكس بيجدّد بكرة — 56 ريال. بالعافية فتحته هالشهر.',
    },
    risk: { en: 'Silent subscription drain 🩸', ar: 'تسريب صامت من الاشتراكات 🩸' },
    choices: [
      { id: 1, text: { en: 'Let it renew, might watch later', ar: 'خلّه يجدّد، يمكن أتفرّج عليه بعدين' },
        balanceDiff: -56, scoreDiff: -10, tags: ['impulse', 'shopping'], emoji: '😴', color: 'border-red-500' },
      { id: 2, text: { en: 'Cancel and resubscribe later', ar: 'ألغي الحين وأشترك بعدين لما أحتاجه' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'saving'], emoji: '✂️', color: 'border-primary/60' },
      { id: 3, text: { en: 'Switch to a cheaper plan', ar: 'أنزّل على باقة أرخص' },
        balanceDiff: -25, scoreDiff: +15, tags: ['smart_compromise', 'saving'], emoji: '📉', color: 'border-secondary/60' },
      { id: 4, text: { en: 'Share with family, split cost', ar: 'أشاركه مع الأهل ونقسّم التكلفة' },
        balanceDiff: -20, scoreDiff: +20, tags: ['smart_compromise', 'family'], emoji: '👨‍👩‍👧', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'crypto-fomo',
    category: 'investment',
    triggers: ['social', 'impulse', 'investment'],
    scenario: {
      en: 'Group chat is hyping a new coin. "Easy 5x." Everyone\'s in.',
      ar: 'القروب قاعد يحمّس على عملة جديدة. "5 أضعاف مضمونة". كل الربع داخلين.',
    },
    risk: { en: 'High-risk peer pressure ⚠️', ar: 'ضغط الربع مخاطره عالية ⚠️' },
    choices: [
      { id: 1, text: { en: 'YOLO 500 SAR in', ar: 'أنزّل 500 ريال بدون ما أفكّر' },
        balanceDiff: -500, scoreDiff: -35, tags: ['impulse', 'social', 'goal_risk'], emoji: '🎲', color: 'border-red-500' },
      { id: 2, text: { en: 'Research first, decide tomorrow', ar: 'أقرأ عنها الأول وأقرر بكرة' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise'], emoji: '🔬', color: 'border-primary/60' },
      { id: 3, text: { en: 'Stick to my real plan', ar: 'ألتزم بخطتي وخلاص' },
        balanceDiff: 0, scoreDiff: +35, tags: ['restraint', 'goal_protect'], emoji: '🛡️', color: 'border-secondary/60' },
      { id: 4, text: { en: 'Try a tiny 50 SAR test', ar: 'أجرّب بـ50 ريال بس' },
        balanceDiff: -50, scoreDiff: +5, tags: ['investment', 'smart_compromise'], emoji: '🧪', color: 'border-cyan-500' },
    ],
    unlockedBy: { metric: 'savingDiscipline', min: 55 },
  },
  {
    id: 'sad-shopping',
    category: 'emotional',
    triggers: ['emotional', 'shopping'],
    scenario: {
      en: 'Rough day. Shein cart is calling. "Retail therapy" energy.',
      ar: 'يومك تعبان ومودك طايح. كرت شي إن قاعد يصارخك. مود "علاج بالتسوّق".',
    },
    risk: { en: 'Emotional spending trigger 💔', ar: 'محفّز صرف على المود 💔' },
    choices: [
      { id: 1, text: { en: 'Checkout, treat myself', ar: 'أكمّل الطلب وأدلّع نفسي' },
        balanceDiff: -240, scoreDiff: -25, tags: ['emotional', 'impulse', 'shopping'], emoji: '😢', color: 'border-red-500' },
      { id: 2, text: { en: 'Save the cart, walk first', ar: 'أحفظ الكرت وأطلع أتمشّى الأول' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise'], emoji: '🚶', color: 'border-primary/60' },
      { id: 3, text: { en: 'Call a friend instead', ar: 'أتصل على ربيع لي بدالها' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect'], emoji: '☎️', color: 'border-secondary/60' },
      { id: 4, text: { en: 'Buy 1 small thing, not 5', ar: 'أشتري شي واحد صغير، مو خمسة' },
        balanceDiff: -45, scoreDiff: +15, tags: ['smart_compromise', 'shopping'], emoji: '🎁', color: 'border-cyan-500' },
    ],
  },
];

// ───────────────────────────────────────────────────────────
// PROFILE COMPUTATION
// ───────────────────────────────────────────────────────────

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

export function computeProfile(history: Decision[]): BehaviorProfile {
  if (history.length === 0) {
    return {
      impulseRisk: 35,
      socialPressure: 40,
      goalCommitment: 50,
      savingDiscipline: 45,
      emotionalTrigger: 'none',
      topCategory: null,
    };
  }

  const total = history.length;
  const has = (tag: DecisionTag) => history.filter(d => d.tags.includes(tag)).length;

  const impulseCount = has('impulse');
  const restraintCount = has('restraint');
  const socialBad = history.filter(d => d.tags.includes('social') && d.scoreDiff < 0).length;
  const socialTotal = has('social');
  const goalProtect = has('goal_protect');
  const goalRisk = has('goal_risk');
  const savingCount = has('saving');

  // Impulse Risk: % impulse choices, biased toward recent
  const impulseRisk = clamp((impulseCount / total) * 100 + (impulseCount > restraintCount ? 10 : -10) + 30);

  // Social Pressure: how often social situations hurt the wallet
  const socialPressure = clamp(
    socialTotal === 0 ? 35 : (socialBad / socialTotal) * 70 + 25
  );

  // Goal Commitment: protects > risks
  const goalCommitment = clamp(
    50 + (goalProtect - goalRisk) * 12
  );

  // Saving Discipline: saving moves + restraint
  const savingDiscipline = clamp(
    35 + (savingCount + restraintCount) * 7 - impulseCount * 5
  );

  // Top emotional trigger: derived from tags in negative-score decisions
  // (categories don't include 'shopping' — tags do, so we infer from tags)
  const tagToTrigger = (tags: DecisionTag[]): BehaviorProfile['emotionalTrigger'] | null => {
    if (tags.includes('emotional')) return 'emotional';
    if (tags.includes('food')) return 'food';
    if (tags.includes('shopping')) return 'shopping';
    if (tags.includes('social')) return 'social';
    return null;
  };
  const negTriggers = history
    .filter(d => d.scoreDiff < 0)
    .reduce<Record<string, number>>((acc, d) => {
      const trig = tagToTrigger(d.tags);
      if (trig) acc[trig] = (acc[trig] ?? 0) + 1;
      return acc;
    }, {});
  let emotionalTrigger: BehaviorProfile['emotionalTrigger'] = 'none';
  let top = 0;
  for (const [trig, count] of Object.entries(negTriggers)) {
    if (count > top) {
      top = count;
      emotionalTrigger = trig as BehaviorProfile['emotionalTrigger'];
    }
  }

  // Top overall category
  const allCats = history.reduce<Record<string, number>>((acc, d) => {
    acc[d.category] = (acc[d.category] ?? 0) + 1;
    return acc;
  }, {});
  let topCategory: ScenarioCategory | null = null;
  let topN = 0;
  for (const [cat, count] of Object.entries(allCats)) {
    if (count > topN) { topN = count; topCategory = cat as ScenarioCategory; }
  }

  return { impulseRisk, socialPressure, goalCommitment, savingDiscipline, emotionalTrigger, topCategory };
}

// ───────────────────────────────────────────────────────────
// ADAPTIVE SCENARIO SELECTION
// ───────────────────────────────────────────────────────────

export function getNextScenario(history: Decision[], profile: BehaviorProfile): Scenario {
  const recentIds = new Set(history.slice(-3).map(d => d.scenarioId));
  const available = SCENARIOS.filter(s => {
    if (s.unlockedBy) {
      if (profile[s.unlockedBy.metric] as number < s.unlockedBy.min) return false;
    }
    return !recentIds.has(s.id);
  });

  if (available.length === 0) return SCENARIOS[0]!;

  // Weight scenarios by triggers matching profile weaknesses
  const scored = available.map(s => {
    let score = 1;
    if (profile.impulseRisk > 55 && s.triggers.includes('impulse')) score += 3;
    if (profile.socialPressure > 55 && s.triggers.includes('social')) score += 3;
    if (profile.savingDiscipline < 45 && s.triggers.includes('saving')) score += 2;
    if (profile.emotionalTrigger !== 'none' && s.category === profile.emotionalTrigger) score += 4;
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

// ───────────────────────────────────────────────────────────
// COACH REACTIONS — Personalized post-decision feedback
// ───────────────────────────────────────────────────────────

export interface CoachReaction {
  headline: string;
  sub: string;
  emoji: string;
  tone: 'win' | 'warn' | 'mixed';
}

export function getCoachReaction(
  choice: Choice,
  scenario: Scenario,
  history: Decision[],
  profile: BehaviorProfile,
  lang: Lang,
): CoachReaction {
  const tags = choice.tags;
  const tone: CoachReaction['tone'] =
    choice.scoreDiff > 15 ? 'win' : choice.scoreDiff < 0 ? 'warn' : 'mixed';

  // Detect patterns
  const sameScenarioImpulses = history.filter(
    d => d.scenarioId === scenario.id && d.tags.includes('impulse')
  ).length;
  const restraintStreak = (() => {
    let s = 0;
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i]!.tags.includes('restraint')) s++;
      else break;
    }
    return s;
  })();

  // Pattern-aware messages (priority order)
  if (tags.includes('impulse') && sameScenarioImpulses >= 2) {
    return {
      tone: 'warn',
      emoji: '👀',
      headline: lang === 'ar'
        ? `طحت بنفس الفخ ${sameScenarioImpulses + 1} مرات الحين`
        : `You've fallen for this ${sameScenarioImpulses + 1} times now`,
      sub: lang === 'ar'
        ? 'نمط واضح وضوح الشمس. يلا نشتغل عليه سوا 💪'
        : 'Clear pattern. Let\'s work on this one together 💪',
    };
  }

  if (tags.includes('restraint') && restraintStreak >= 2) {
    return {
      tone: 'win',
      emoji: '🔥',
      headline: lang === 'ar'
        ? `${restraintStreak + 1} قرارات منضبطة ورا بعض!`
        : `${restraintStreak + 1} disciplined calls in a row!`,
      sub: lang === 'ar' ? 'كذا تبني الثروة بهدوء وبدون ضجة.' : 'This is how wealth gets built quietly.',
    };
  }

  if (tags.includes('social') && tags.includes('impulse') && profile.socialPressure > 60) {
    return {
      tone: 'warn',
      emoji: '🫠',
      headline: lang === 'ar'
        ? 'ملاحظ إنك تصرف أكثر مع الربع 👀'
        : 'We noticed you spend more when influenced by friends 👀',
      sub: lang === 'ar' ? 'مو غلط تستمتع، بس خلّك واعي.' : 'Not wrong to enjoy — just stay aware.',
    };
  }

  if (tags.includes('emotional') && tags.includes('impulse')) {
    return {
      tone: 'warn',
      emoji: '💔',
      headline: lang === 'ar' ? 'شريات على المود التعبان — وقّف وخذ نفس.' : 'Mood-driven buys. Let\'s pause and breathe.',
      sub: lang === 'ar' ? 'الفلوس ما تصلّح المود، النومة هي اللي تصلّحه.' : 'Money won\'t fix the mood. Sleep usually does.',
    };
  }

  if (tags.includes('late_night') && tags.includes('impulse')) {
    return {
      tone: 'warn',
      emoji: '🌙',
      headline: lang === 'ar' ? 'قرارات الليل غالباً تعضّك الصبح.' : 'Late-night decisions usually bite by morning.',
      sub: lang === 'ar' ? 'جرّب قاعدة: ما في شراء بعد نص الليل.' : 'Try a rule: no purchases past midnight.',
    };
  }

  if (tags.includes('goal_protect')) {
    return {
      tone: 'win',
      emoji: '🛡️',
      headline: lang === 'ar' ? 'حميت هدفك حتى مع الضغط 🔥' : 'You protected your goal under pressure 🔥',
      sub: lang === 'ar' ? 'هذا اللي يسمّونه نضج مالي.' : 'This is what financial maturity looks like.',
    };
  }

  if (tags.includes('smart_compromise')) {
    return {
      tone: 'win',
      emoji: '🧠',
      headline: lang === 'ar' ? 'حل وسط ذكي — كسبت من الطرفين.' : 'Smart middle ground — you won both sides.',
      sub: lang === 'ar' ? 'مو لازم تختار بين الونّاسة والوعي.' : 'You don\'t have to pick between fun and awareness.',
    };
  }

  if (tags.includes('saving') || tags.includes('investment')) {
    return {
      tone: 'win',
      emoji: '📈',
      headline: lang === 'ar' ? 'حركة بنّاءة. نفسك بعد سنين بيشكرك.' : 'Builder move. Future-you is grateful.',
      sub: lang === 'ar' ? 'الانضباط بالهدوء أقوى استثمار.' : 'Quiet discipline is the loudest investment.',
    };
  }

  if (tags.includes('impulse')) {
    return {
      tone: 'warn',
      emoji: '😬',
      headline: lang === 'ar' ? 'المحفظة صرخت بصمت.' : 'Your wallet just sighed.',
      sub: lang === 'ar' ? 'ما صار شي. نتعلّم ونكمّل.' : 'No big deal. We learn and move.',
    };
  }

  // Fallback neutral
  return {
    tone: 'mixed',
    emoji: '🧠',
    headline: lang === 'ar' ? 'قرار مقبول. يلا نشوف اللي بعده.' : 'Reasonable call. Let\'s see what\'s next.',
    sub: lang === 'ar' ? 'كل خيار يكشف لي نمط.' : 'Every choice reveals a pattern.',
  };
}

// ───────────────────────────────────────────────────────────
// PROFILE NARRATIVE INSIGHTS — for dashboard "Coach Pulse"
// ───────────────────────────────────────────────────────────

export function getProfileInsights(profile: BehaviorProfile, history: Decision[], lang: Lang): string[] {
  const out: string[] = [];

  if (history.length === 0) {
    return [lang === 'ar'
      ? 'يلا ابدأ التحدي وأنا أبدأ أقرأ نمطك المالي 🧠'
      : 'Start a quest so I can begin reading your money patterns 🧠'];
  }

  if (profile.socialPressure > 60) {
    out.push(lang === 'ar'
      ? 'ملاحظ إنك تصرف أكثر تحت تأثير الربع 👀'
      : 'We noticed you spend more when influenced by friends 👀');
  }
  if (profile.impulseRisk > 60) {
    out.push(lang === 'ar'
      ? 'شريّاتك الفجائية تجيك غالباً وأنت متأخّر بالليل.'
      : 'Your impulse buys tend to land late at night.');
  }
  if (profile.goalCommitment >= 65) {
    out.push(lang === 'ar'
      ? 'تحمي أهدافك حتى مع الضغط 🔥'
      : 'You protect your savings goals well under pressure 🔥');
  }
  if (profile.emotionalTrigger === 'food') {
    out.push(lang === 'ar'
      ? 'توصيل الأكل صار رقم 1 على لستة أعداء محفظتك 😭'
      : 'Food delivery is becoming your financial villain 😭');
  }
  if (profile.emotionalTrigger === 'shopping') {
    out.push(lang === 'ar'
      ? 'التسوّق الفجائي ياكل من فلوسك أكثر مما تتخيّل.'
      : 'Random shopping is eating more than you think.');
  }
  if (profile.savingDiscipline >= 65) {
    out.push(lang === 'ar'
      ? 'انضباطك بالتوفير قاعد يتحسّن خطوة خطوة 💪'
      : 'Your saving discipline is improving steadily 💪');
  }

  if (out.length === 0) {
    out.push(lang === 'ar'
      ? 'نمطك متوازن لحد الحين. كمّل وبنشوف أبعد.'
      : 'Your pattern is balanced so far. Keep going so we can see further.');
  }

  return out.slice(0, 3);
}

// ───────────────────────────────────────────────────────────
// Profile axis labels (for UI bars)
// ───────────────────────────────────────────────────────────

export function profileLabel(metric: keyof BehaviorProfile, value: number | string, lang: Lang): string {
  if (typeof value === 'string') {
    const map: Record<string, Bi> = {
      food: { en: 'Food', ar: 'الأكل' },
      social: { en: 'Social', ar: 'الجو الاجتماعي' },
      shopping: { en: 'Shopping', ar: 'التسوق' },
      emotional: { en: 'Mood', ar: 'المزاج' },
      none: { en: 'None yet', ar: 'لسا ما ظهر' },
    };
    return map[value]?.[lang] ?? value;
  }
  // Numeric tier labels
  const tier = value < 35 ? 'low' : value < 65 ? 'med' : 'high';
  const positive = metric === 'goalCommitment' || metric === 'savingDiscipline';
  const labels: Record<string, Bi> = positive
    ? {
      low:  { en: 'Building',   ar: 'لسا تبني' },
      med:  { en: 'Improving',  ar: 'يتحسّن' },
      high: { en: 'Strong',     ar: 'قوي' },
    }
    : {
      low:  { en: 'Low',     ar: 'منخفض' },
      med:  { en: 'Medium',  ar: 'متوسط' },
      high: { en: 'High',    ar: 'مرتفع' },
    };
  return labels[tier]![lang];
}

// ───────────────────────────────────────────────────────────
// Financial Mood — vibe state derived from recent behavior
// ───────────────────────────────────────────────────────────

export interface FinancialMood {
  label: string;
  emoji: string;
  tone: 'positive' | 'warning' | 'neutral' | 'danger';
}

export function getFinancialMood(profile: BehaviorProfile, history: Decision[], lang: Lang): FinancialMood {
  if (history.length === 0) {
    return { label: lang === 'ar' ? 'قاعد أحمّي' : 'Warming Up', emoji: '🌱', tone: 'neutral' };
  }
  const recent = history.slice(-3);
  const recentBad = recent.filter(d => d.scoreDiff < 0).length;
  const recentGood = recent.filter(d => d.scoreDiff > 0).length;

  if (recentBad >= 2 && profile.emotionalTrigger === 'emotional') {
    return { label: lang === 'ar' ? 'تصرف على المود' : 'Emotionally Spending', emoji: '💔', tone: 'danger' };
  }
  if (recentBad >= 2 && profile.socialPressure >= 60) {
    return { label: lang === 'ar' ? 'ضغط الربع شغّال' : 'Social Pressure Active', emoji: '👀', tone: 'warning' };
  }
  if (recentBad >= 2) {
    return { label: lang === 'ar' ? 'مود YOLO' : 'YOLO Mode', emoji: '😭', tone: 'warning' };
  }
  if (recentGood >= 2 && profile.savingDiscipline >= 60) {
    return { label: lang === 'ar' ? 'طاقة محوّش ذكي' : 'Smart Saver Energy', emoji: '🔥', tone: 'positive' };
  }
  if (recentGood >= 2) {
    return { label: lang === 'ar' ? 'مود الانضباط' : 'Discipline Era', emoji: '✨', tone: 'positive' };
  }
  if (profile.goalCommitment >= 60) {
    return { label: lang === 'ar' ? 'كل شي تحت السيطرة' : 'Locked In', emoji: '🔒', tone: 'positive' };
  }
  return { label: lang === 'ar' ? 'فايب متوازن' : 'Balanced Vibe', emoji: '⚖️', tone: 'neutral' };
}

// ───────────────────────────────────────────────────────────
// Pattern Detection — named behavioral patterns
// ───────────────────────────────────────────────────────────

export interface DetectedPattern {
  id: string;
  label: string;
  desc: string;
  severity: 'good' | 'watch' | 'risk';
  emoji: string;
}

export function getDetectedPatterns(history: Decision[], profile: BehaviorProfile, lang: Lang): DetectedPattern[] {
  if (history.length < 3) return [];
  const out: DetectedPattern[] = [];
  const negTags = history.filter(d => d.scoreDiff < 0).flatMap(d => d.tags);
  const count = (tag: string) => negTags.filter(t => t === tag).length;

  if (count('emotional') >= 2) {
    out.push({
      id: 'emotional-spending',
      label: lang === 'ar' ? 'صرف على المود' : 'Emotional Spending',
      desc: lang === 'ar' ? 'تصرف أكثر لما يطيح مودك' : 'You spend more when your mood drops',
      severity: 'risk', emoji: '💔',
    });
  }
  if (count('social') >= 2 || profile.socialPressure >= 65) {
    out.push({
      id: 'social-pressure',
      label: lang === 'ar' ? 'تأثير الربع' : 'Social Pressure Influence',
      desc: lang === 'ar' ? 'الجو حول الربع يحرّك قراراتك' : 'Friends shape your money calls',
      severity: 'watch', emoji: '👀',
    });
  }
  if (count('shopping') >= 2 || count('impulse') >= 2) {
    out.push({
      id: 'fomo-spending',
      label: lang === 'ar' ? 'صرف فومو' : 'FOMO Spending',
      desc: lang === 'ar' ? 'العروض والترند يجذبونك على طول' : 'Sales and trends pull you in',
      severity: 'risk', emoji: '⚡',
    });
  }
  if (count('subscription') >= 1) {
    out.push({
      id: 'sub-leakage',
      label: lang === 'ar' ? 'تسرّب اشتراكات' : 'Subscription Leakage',
      desc: lang === 'ar' ? 'اشتراكات تاكل من رصيدك بدون ما تحس' : 'Subscriptions quietly drain you',
      severity: 'watch', emoji: '🧾',
    });
  }
  if (profile.goalCommitment >= 65) {
    out.push({
      id: 'goal-oriented',
      label: lang === 'ar' ? 'سلوك هدفه واضح' : 'Goal-Oriented Behavior',
      desc: lang === 'ar' ? 'تحمي أهدافك حتى مع الضغط' : 'You protect goals under pressure',
      severity: 'good', emoji: '🎯',
    });
  }
  return out.slice(0, 3);
}
