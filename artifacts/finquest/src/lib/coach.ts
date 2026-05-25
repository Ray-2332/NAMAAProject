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
      ar: 'الساعة 1 الليل. تصفح وفجأة هنقرستيشن يطلعلك خصم 30%.',
    },
    risk: { en: 'Late-night spending zone ⏰', ar: 'منطقة صرف الليل ⏰' },
    choices: [
      { id: 1, text: { en: 'Order immediately 🍔', ar: 'أطلب فوراً 🍔' },
        balanceDiff: -85, scoreDiff: -25, tags: ['impulse', 'food', 'late_night'], emoji: '🍔', color: 'border-red-500' },
      { id: 2, text: { en: 'Make something at home', ar: 'أسوي شي بالبيت' },
        balanceDiff: -15, scoreDiff: +25, tags: ['restraint', 'saving'], emoji: '🥪', color: 'border-violet-500' },
      { id: 3, text: { en: 'Save the deal for tomorrow', ar: 'أحفظ العرض لبكرة' },
        balanceDiff: 0, scoreDiff: +20, tags: ['restraint', 'smart_compromise'], emoji: '⏰', color: 'border-cyan-500' },
      { id: 4, text: { en: 'Close the app entirely', ar: 'أقفل التطبيق نهائياً' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect'], emoji: '📵', color: 'border-fuchsia-500' },
    ],
  },
  {
    id: 'friend-dinner',
    category: 'social',
    triggers: ['social', 'goal_risk'],
    scenario: {
      en: 'Your friends want to try a fancy new restaurant. Average bill: 180 SAR.',
      ar: 'أصحابك يبون يجربون مطعم جديد فخم. المتوسط: 180 ريال.',
    },
    risk: { en: 'Your phone goal is at risk 📱', ar: 'هدف الجوال في خطر 📱' },
    choices: [
      { id: 1, text: { en: 'Go and spend 180 SAR', ar: 'أروح وأصرف 180 ريال' },
        balanceDiff: -180, scoreDiff: -20, tags: ['social', 'impulse', 'goal_risk'], emoji: '💸', color: 'border-red-500' },
      { id: 2, text: { en: 'Suggest a cheaper place', ar: 'أقترح مكان أرخص' },
        balanceDiff: -60, scoreDiff: +15, tags: ['social', 'smart_compromise'], emoji: '🍕', color: 'border-fuchsia-500' },
      { id: 3, text: { en: 'Skip and save', ar: 'أعتذر وأدخّر' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect', 'saving'], emoji: '🏠', color: 'border-violet-500' },
      { id: 4, text: { en: 'Go but eat before, only get drink', ar: 'أروح بس آكل قبل وأطلب مشروب فقط' },
        balanceDiff: -25, scoreDiff: +20, tags: ['social', 'smart_compromise'], emoji: '🧠', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'gadget-sale',
    category: 'impulse',
    triggers: ['shopping', 'impulse'],
    scenario: {
      en: 'A flash sale on AirPods drops to 599 SAR. Ends in 2 hours.',
      ar: 'تخفيض سريع على الإيربودز نزل 599 ريال. ينتهي خلال ساعتين.',
    },
    risk: { en: 'FOMO alert 🚨', ar: 'إنذار الخوف من الفوات 🚨' },
    choices: [
      { id: 1, text: { en: 'Buy now before it ends', ar: 'أشتري قبل ما ينتهي' },
        balanceDiff: -599, scoreDiff: -30, tags: ['impulse', 'shopping', 'goal_risk'], emoji: '⚡', color: 'border-red-500' },
      { id: 2, text: { en: 'Add to wishlist, sleep on it', ar: 'أحفظها للمفضلة وأفكّر' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise'], emoji: '💭', color: 'border-violet-500' },
      { id: 3, text: { en: 'Check if I really need them', ar: 'أسأل نفسي هل أحتاجها فعلاً' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect'], emoji: '🧐', color: 'border-fuchsia-500' },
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
      ar: 'ابن عمك يطلب يستلف 200 ريال للشهر الجاي.',
    },
    risk: { en: 'Family pressure 💜', ar: 'ضغط العائلة 💜' },
    choices: [
      { id: 1, text: { en: 'Give it without conditions', ar: 'أعطيه بدون شروط' },
        balanceDiff: -200, scoreDiff: -10, tags: ['social', 'family', 'goal_risk'], emoji: '💸', color: 'border-red-500' },
      { id: 2, text: { en: 'Lend half, the rest later', ar: 'أعطيه النص والباقي بعدين' },
        balanceDiff: -100, scoreDiff: +10, tags: ['family', 'smart_compromise'], emoji: '🤝', color: 'border-fuchsia-500' },
      { id: 3, text: { en: 'Politely say I can\'t this month', ar: 'أعتذر بأدب الشهر هذا' },
        balanceDiff: 0, scoreDiff: +20, tags: ['restraint', 'goal_protect'], emoji: '🙏', color: 'border-violet-500' },
      { id: 4, text: { en: 'Help him plan instead', ar: 'أساعده يخطط بدل الفلوس' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise', 'family'], emoji: '🧠', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'bonus-received',
    category: 'saving',
    triggers: ['saving'],
    scenario: {
      en: 'You received an unexpected 800 SAR bonus. What\'s the move?',
      ar: 'وصلك مكافأة غير متوقعة 800 ريال. وش الحركة؟',
    },
    risk: { en: 'Decision moment ✨', ar: 'لحظة قرار ✨' },
    choices: [
      { id: 1, text: { en: 'Splurge on something fun', ar: 'أصرفها على شي ممتع' },
        balanceDiff: +200, scoreDiff: -15, tags: ['impulse', 'shopping'], emoji: '🛍️', color: 'border-red-500' },
      { id: 2, text: { en: 'Save it all to my goal', ar: 'أحطها كاملة بهدفي' },
        balanceDiff: +800, scoreDiff: +35, tags: ['saving', 'goal_protect'], emoji: '🎯', color: 'border-violet-500' },
      { id: 3, text: { en: '50/50 — half save, half enjoy', ar: 'نص أدخّر ونص أستمتع' },
        balanceDiff: +400, scoreDiff: +25, tags: ['smart_compromise', 'saving'], emoji: '⚖️', color: 'border-fuchsia-500' },
      { id: 4, text: { en: 'Try a small investment', ar: 'أجرّب استثمار بسيط' },
        balanceDiff: +800, scoreDiff: +30, tags: ['investment', 'saving'], emoji: '📈', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'subscription-renew',
    category: 'subscription',
    triggers: ['shopping'],
    scenario: {
      en: 'Netflix is renewing tomorrow — 56 SAR. You barely watched it this month.',
      ar: 'نتفلكس بتجدّد بكرة — 56 ريال. بالكاد فتحته الشهر هذا.',
    },
    risk: { en: 'Silent subscription drain 🩸', ar: 'تسريب صامت من الاشتراكات 🩸' },
    choices: [
      { id: 1, text: { en: 'Let it renew, might watch later', ar: 'خليه يجدّد، يمكن أشاهد' },
        balanceDiff: -56, scoreDiff: -10, tags: ['impulse', 'shopping'], emoji: '😴', color: 'border-red-500' },
      { id: 2, text: { en: 'Cancel and resubscribe later', ar: 'ألغي والحين اشترك بعدين' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'saving'], emoji: '✂️', color: 'border-violet-500' },
      { id: 3, text: { en: 'Switch to a cheaper plan', ar: 'أنزّل لخطة أرخص' },
        balanceDiff: -25, scoreDiff: +15, tags: ['smart_compromise', 'saving'], emoji: '📉', color: 'border-fuchsia-500' },
      { id: 4, text: { en: 'Share with family, split cost', ar: 'أشاركه مع العائلة وأقسم التكلفة' },
        balanceDiff: -20, scoreDiff: +20, tags: ['smart_compromise', 'family'], emoji: '👨‍👩‍👧', color: 'border-cyan-500' },
    ],
  },
  {
    id: 'crypto-fomo',
    category: 'investment',
    triggers: ['social', 'impulse', 'investment'],
    scenario: {
      en: 'Group chat is hyping a new coin. "Easy 5x." Everyone\'s in.',
      ar: 'القروب يحمّس على عملة جديدة. "5 أضعاف مضمونة". كلهم داخلين.',
    },
    risk: { en: 'High-risk peer pressure ⚠️', ar: 'ضغط جماعي عالي المخاطر ⚠️' },
    choices: [
      { id: 1, text: { en: 'YOLO 500 SAR in', ar: 'أنزّل 500 ريال بدون تفكير' },
        balanceDiff: -500, scoreDiff: -35, tags: ['impulse', 'social', 'goal_risk'], emoji: '🎲', color: 'border-red-500' },
      { id: 2, text: { en: 'Research first, decide tomorrow', ar: 'أبحث الأول، أقرر بكرة' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise'], emoji: '🔬', color: 'border-violet-500' },
      { id: 3, text: { en: 'Stick to my real plan', ar: 'ألتزم بخطتي الحقيقية' },
        balanceDiff: 0, scoreDiff: +35, tags: ['restraint', 'goal_protect'], emoji: '🛡️', color: 'border-fuchsia-500' },
      { id: 4, text: { en: 'Try a tiny 50 SAR test', ar: 'أجرّب بـ50 ريال فقط' },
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
      ar: 'يوم تعبان. كرت شي إن يناديك. مود "علاج بالتسوق".',
    },
    risk: { en: 'Emotional spending trigger 💔', ar: 'محفّز صرف عاطفي 💔' },
    choices: [
      { id: 1, text: { en: 'Checkout, treat myself', ar: 'أكمّل الطلب، أدلّع نفسي' },
        balanceDiff: -240, scoreDiff: -25, tags: ['emotional', 'impulse', 'shopping'], emoji: '😢', color: 'border-red-500' },
      { id: 2, text: { en: 'Save the cart, walk first', ar: 'أحفظ الكرت وأطلع أمشي أول' },
        balanceDiff: 0, scoreDiff: +25, tags: ['restraint', 'smart_compromise'], emoji: '🚶', color: 'border-violet-500' },
      { id: 3, text: { en: 'Call a friend instead', ar: 'أتصل بصديق بدالها' },
        balanceDiff: 0, scoreDiff: +30, tags: ['restraint', 'goal_protect'], emoji: '☎️', color: 'border-fuchsia-500' },
      { id: 4, text: { en: 'Buy 1 small thing, not 5', ar: 'أشتري شي صغير واحد، مو خمسة' },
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
        ? `وقعت بنفس الفخ ${sameScenarioImpulses + 1} مرات الحين`
        : `You've fallen for this ${sameScenarioImpulses + 1} times now`,
      sub: lang === 'ar'
        ? 'نمط واضح. خل نشتغل عليه سوا 💪'
        : 'Clear pattern. Let\'s work on this one together 💪',
    };
  }

  if (tags.includes('restraint') && restraintStreak >= 2) {
    return {
      tone: 'win',
      emoji: '🔥',
      headline: lang === 'ar'
        ? `${restraintStreak + 1} قرارات منضبطة على التوالي!`
        : `${restraintStreak + 1} disciplined calls in a row!`,
      sub: lang === 'ar' ? 'هذا اللي يبني الثروة بصمت.' : 'This is how wealth gets built quietly.',
    };
  }

  if (tags.includes('social') && tags.includes('impulse') && profile.socialPressure > 60) {
    return {
      tone: 'warn',
      emoji: '🫠',
      headline: lang === 'ar'
        ? 'لاحظت إنك تصرف أكثر مع الأصحاب 👀'
        : 'We noticed you spend more when influenced by friends 👀',
      sub: lang === 'ar' ? 'مو غلط تستمتع، بس خلّيك واعي.' : 'Not wrong to enjoy — just stay aware.',
    };
  }

  if (tags.includes('emotional') && tags.includes('impulse')) {
    return {
      tone: 'warn',
      emoji: '💔',
      headline: lang === 'ar' ? 'مشتريات بمزاج صعب — نوقف نتنفس.' : 'Mood-driven buys. Let\'s pause and breathe.',
      sub: lang === 'ar' ? 'الفلوس ما تصلّح المزاج، بس النوم يصلّحه.' : 'Money won\'t fix the mood. Sleep usually does.',
    };
  }

  if (tags.includes('late_night') && tags.includes('impulse')) {
    return {
      tone: 'warn',
      emoji: '🌙',
      headline: lang === 'ar' ? 'قرارات الليل غالباً تعض الصبح.' : 'Late-night decisions usually bite by morning.',
      sub: lang === 'ar' ? 'جرّب قاعدة: لا شراء بعد منتصف الليل.' : 'Try a rule: no purchases past midnight.',
    };
  }

  if (tags.includes('goal_protect')) {
    return {
      tone: 'win',
      emoji: '🛡️',
      headline: lang === 'ar' ? 'حميت هدفك تحت الضغط 🔥' : 'You protected your goal under pressure 🔥',
      sub: lang === 'ar' ? 'هذا اسمه نضج مالي.' : 'This is what financial maturity looks like.',
    };
  }

  if (tags.includes('smart_compromise')) {
    return {
      tone: 'win',
      emoji: '🧠',
      headline: lang === 'ar' ? 'حل وسط ذكي — كسبت من الطرفين.' : 'Smart middle ground — you won both sides.',
      sub: lang === 'ar' ? 'مو لازم تختار بين المتعة والوعي.' : 'You don\'t have to pick between fun and awareness.',
    };
  }

  if (tags.includes('saving') || tags.includes('investment')) {
    return {
      tone: 'win',
      emoji: '📈',
      headline: lang === 'ar' ? 'حركة بنّاءة. نفسك المستقبلي يشكرك.' : 'Builder move. Future-you is grateful.',
      sub: lang === 'ar' ? 'الانضباط الصامت أقوى استثمار.' : 'Quiet discipline is the loudest investment.',
    };
  }

  if (tags.includes('impulse')) {
    return {
      tone: 'warn',
      emoji: '😬',
      headline: lang === 'ar' ? 'محفظتك صرخت بصمت.' : 'Your wallet just sighed.',
      sub: lang === 'ar' ? 'ما صار شي. نتعلم ونكمل.' : 'No big deal. We learn and move.',
    };
  }

  // Fallback neutral
  return {
    tone: 'mixed',
    emoji: '🧠',
    headline: lang === 'ar' ? 'قرار مقبول. خلنا نشوف وش بعده.' : 'Reasonable call. Let\'s see what\'s next.',
    sub: lang === 'ar' ? 'كل اختيار يكشف نمط.' : 'Every choice reveals a pattern.',
  };
}

// ───────────────────────────────────────────────────────────
// PROFILE NARRATIVE INSIGHTS — for dashboard "Coach Pulse"
// ───────────────────────────────────────────────────────────

export function getProfileInsights(profile: BehaviorProfile, history: Decision[], lang: Lang): string[] {
  const out: string[] = [];

  if (history.length === 0) {
    return [lang === 'ar'
      ? 'ابدأ التحدي عشان أبدأ أحلّل نمطك المالي 🧠'
      : 'Start a quest so I can begin reading your money patterns 🧠'];
  }

  if (profile.socialPressure > 60) {
    out.push(lang === 'ar'
      ? 'لاحظت إنك تصرف أكثر تحت تأثير الأصحاب 👀'
      : 'We noticed you spend more when influenced by friends 👀');
  }
  if (profile.impulseRisk > 60) {
    out.push(lang === 'ar'
      ? 'مشترياتك العاطفية تجي غالباً متأخر بالليل.'
      : 'Your impulse buys tend to land late at night.');
  }
  if (profile.goalCommitment >= 65) {
    out.push(lang === 'ar'
      ? 'تحمي أهدافك تحت الضغط 🔥'
      : 'You protect your savings goals well under pressure 🔥');
  }
  if (profile.emotionalTrigger === 'food') {
    out.push(lang === 'ar'
      ? 'توصيل الأكل صار العدو الأول لمحفظتك 😭'
      : 'Food delivery is becoming your financial villain 😭');
  }
  if (profile.emotionalTrigger === 'shopping') {
    out.push(lang === 'ar'
      ? 'التسوق العشوائي يستهلك أكثر مما تتوقع.'
      : 'Random shopping is eating more than you think.');
  }
  if (profile.savingDiscipline >= 65) {
    out.push(lang === 'ar'
      ? 'انضباطك بالادخار يتحسّن بثبات 💪'
      : 'Your saving discipline is improving steadily 💪');
  }

  if (out.length === 0) {
    out.push(lang === 'ar'
      ? 'نمطك متوازن للحين. كمّل عشان نشوف أبعد.'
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
      low:  { en: 'Building',   ar: 'تتبنى' },
      med:  { en: 'Improving',  ar: 'تتحسن' },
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
    return { label: lang === 'ar' ? 'في وضع التحضير' : 'Warming Up', emoji: '🌱', tone: 'neutral' };
  }
  const recent = history.slice(-3);
  const recentBad = recent.filter(d => d.scoreDiff < 0).length;
  const recentGood = recent.filter(d => d.scoreDiff > 0).length;

  if (recentBad >= 2 && profile.emotionalTrigger === 'emotional') {
    return { label: lang === 'ar' ? 'صرف عاطفي' : 'Emotionally Spending', emoji: '💔', tone: 'danger' };
  }
  if (recentBad >= 2 && profile.socialPressure >= 60) {
    return { label: lang === 'ar' ? 'الضغط الاجتماعي مفعّل' : 'Social Pressure Active', emoji: '👀', tone: 'warning' };
  }
  if (recentBad >= 2) {
    return { label: lang === 'ar' ? 'وضع YOLO' : 'YOLO Mode', emoji: '😭', tone: 'warning' };
  }
  if (recentGood >= 2 && profile.savingDiscipline >= 60) {
    return { label: lang === 'ar' ? 'طاقة مدخّر ذكي' : 'Smart Saver Energy', emoji: '🔥', tone: 'positive' };
  }
  if (recentGood >= 2) {
    return { label: lang === 'ar' ? 'عصر الانضباط' : 'Discipline Era', emoji: '✨', tone: 'positive' };
  }
  if (profile.goalCommitment >= 60) {
    return { label: lang === 'ar' ? 'الوضع تحت السيطرة' : 'Locked In', emoji: '🔒', tone: 'positive' };
  }
  return { label: lang === 'ar' ? 'وضع متوازن' : 'Balanced Vibe', emoji: '⚖️', tone: 'neutral' };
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
      label: lang === 'ar' ? 'صرف عاطفي' : 'Emotional Spending',
      desc: lang === 'ar' ? 'تصرفين أكثر لما يتعب مزاجك' : 'You spend more when your mood drops',
      severity: 'risk', emoji: '💔',
    });
  }
  if (count('social') >= 2 || profile.socialPressure >= 65) {
    out.push({
      id: 'social-pressure',
      label: lang === 'ar' ? 'تأثير اجتماعي' : 'Social Pressure Influence',
      desc: lang === 'ar' ? 'الجو الاجتماعي يحرّك قراراتك' : 'Friends shape your money calls',
      severity: 'watch', emoji: '👀',
    });
  }
  if (count('shopping') >= 2 || count('impulse') >= 2) {
    out.push({
      id: 'fomo-spending',
      label: lang === 'ar' ? 'صرف خوف الفوت' : 'FOMO Spending',
      desc: lang === 'ar' ? 'العروض والترندات تستفزك' : 'Sales and trends pull you in',
      severity: 'risk', emoji: '⚡',
    });
  }
  if (count('subscription') >= 1) {
    out.push({
      id: 'sub-leakage',
      label: lang === 'ar' ? 'تسرّب اشتراكات' : 'Subscription Leakage',
      desc: lang === 'ar' ? 'اشتراكات تأكل من رصيدك بصمت' : 'Subscriptions quietly drain you',
      severity: 'watch', emoji: '🧾',
    });
  }
  if (profile.goalCommitment >= 65) {
    out.push({
      id: 'goal-oriented',
      label: lang === 'ar' ? 'سلوك هادف' : 'Goal-Oriented Behavior',
      desc: lang === 'ar' ? 'تحمين أهدافك حتى تحت الضغط' : 'You protect goals under pressure',
      severity: 'good', emoji: '🎯',
    });
  }
  return out.slice(0, 3);
}
