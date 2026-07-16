// Server-authoritative scenario content — the financial challenge pool.
// Ported from the original client-side prototype (artifacts/finquest/src/lib/coach.ts),
// which is no longer the source of truth: the frontend now only ever sees
// scenario content via GET /challenges/next, never this module directly.

export interface Bi {
  en: string;
  ar: string;
}

export type DecisionTag =
  | "impulse"
  | "restraint"
  | "social"
  | "emotional"
  | "late_night"
  | "food"
  | "shopping"
  | "saving"
  | "goal_protect"
  | "goal_risk"
  | "smart_compromise"
  | "investment"
  | "family";

export type ScenarioCategory =
  | "food"
  | "social"
  | "impulse"
  | "emotional"
  | "investment"
  | "saving"
  | "subscription";

export interface ScenarioChoice {
  id: number;
  text: Bi;
  balanceDiff: number;
  scoreDiff: number;
  tags: DecisionTag[];
  emoji: string;
  color: string;
}

export interface UnlockRequirement {
  metric: "impulseRisk" | "socialPressure" | "goalCommitment" | "savingDiscipline";
  min: number;
}

export interface Scenario {
  id: string;
  category: ScenarioCategory;
  triggers: DecisionTag[];
  scenario: Bi;
  risk: Bi;
  choices: ScenarioChoice[];
  unlockedBy?: UnlockRequirement;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "late-night-food",
    category: "food",
    triggers: ["food", "late_night", "impulse"],
    scenario: {
      en: "It's 1AM. You're scrolling and HungerStation pops up with a 30% off deal.",
      ar: "الساعة 1 بالليل. قاعد تتصفّح ولقيت هنقرستيشن طالع خصم 30%.",
    },
    risk: { en: "Late-night spending zone ⏰", ar: "منطقة صرف الليل ⏰" },
    choices: [
      {
        id: 1,
        text: { en: "Order immediately 🍔", ar: "أطلب على طول 🍔" },
        balanceDiff: -85,
        scoreDiff: -25,
        tags: ["impulse", "food", "late_night"],
        emoji: "🍔",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Make something at home", ar: "أسوّي لي شي بالبيت" },
        balanceDiff: -15,
        scoreDiff: 25,
        tags: ["restraint", "saving"],
        emoji: "🥪",
        color: "border-blue-500",
      },
      {
        id: 3,
        text: { en: "Save the deal for tomorrow", ar: "أحفظ العرض لباكر" },
        balanceDiff: 0,
        scoreDiff: 20,
        tags: ["restraint", "smart_compromise"],
        emoji: "⏰",
        color: "border-teal-500",
      },
      {
        id: 4,
        text: { en: "Close the app entirely", ar: "أسكّر التطبيق ع طول" },
        balanceDiff: 0,
        scoreDiff: 30,
        tags: ["restraint", "goal_protect"],
        emoji: "📵",
        color: "border-purple-500",
      },
    ],
  },
  {
    id: "friend-dinner",
    category: "social",
    triggers: ["social", "goal_risk"],
    scenario: {
      en: "Your friends want to try a fancy new restaurant. Average bill: 180 SAR.",
      ar: "ربعك يبون يجرّبون مطعم جديد فاخر. المتوسط: 180 ريال.",
    },
    risk: { en: "Your phone goal is at risk 📱", ar: "هدف الجوال في خطر 📱" },
    choices: [
      {
        id: 1,
        text: { en: "Go and spend 180 SAR", ar: "أروح وأصرف 180 ريال" },
        balanceDiff: -180,
        scoreDiff: -20,
        tags: ["social", "impulse", "goal_risk"],
        emoji: "💸",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Suggest a cheaper place", ar: "أقترح مكان أرخص" },
        balanceDiff: -60,
        scoreDiff: 15,
        tags: ["social", "smart_compromise"],
        emoji: "🍕",
        color: "border-purple-500",
      },
      {
        id: 3,
        text: { en: "Skip and save", ar: "أعتذر وأحوّش" },
        balanceDiff: 0,
        scoreDiff: 30,
        tags: ["restraint", "goal_protect", "saving"],
        emoji: "🏠",
        color: "border-blue-500",
      },
      {
        id: 4,
        text: { en: "Go but eat before, only get drink", ar: "أروح بس آكل قبل وأطلب مشروب بس" },
        balanceDiff: -25,
        scoreDiff: 20,
        tags: ["social", "smart_compromise"],
        emoji: "🧠",
        color: "border-teal-500",
      },
    ],
  },
  {
    id: "gadget-sale",
    category: "impulse",
    triggers: ["shopping", "impulse"],
    scenario: {
      en: "A flash sale on AirPods drops to 599 SAR. Ends in 2 hours.",
      ar: "تخفيض سريع على الإيربودز نزل لـ599 ريال. باقي ساعتين ويخلص.",
    },
    risk: { en: "FOMO alert 🚨", ar: "إنذار فومو 🚨" },
    choices: [
      {
        id: 1,
        text: { en: "Buy now before it ends", ar: "أشتري قبل ما يخلص" },
        balanceDiff: -599,
        scoreDiff: -30,
        tags: ["impulse", "shopping", "goal_risk"],
        emoji: "⚡",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Add to wishlist, sleep on it", ar: "أحطها بالمفضلة وأفكّر بها" },
        balanceDiff: 0,
        scoreDiff: 25,
        tags: ["restraint", "smart_compromise"],
        emoji: "💭",
        color: "border-blue-500",
      },
      {
        id: 3,
        text: { en: "Check if I really need them", ar: "أسأل نفسي: أنا فعلاً محتاجها؟" },
        balanceDiff: 0,
        scoreDiff: 30,
        tags: ["restraint", "goal_protect"],
        emoji: "🧐",
        color: "border-purple-500",
      },
      {
        id: 4,
        text: { en: "Compare with cheaper options", ar: "أقارن مع خيارات أرخص" },
        balanceDiff: -180,
        scoreDiff: 10,
        tags: ["shopping", "smart_compromise"],
        emoji: "🔍",
        color: "border-teal-500",
      },
    ],
  },
  {
    id: "family-loan",
    category: "social",
    triggers: ["family", "social"],
    scenario: {
      en: "Your cousin asks to borrow 200 SAR until next month.",
      ar: "ابن عمك طالب يسلّفك 200 ريال لين الشهر الجاي.",
    },
    risk: { en: "Family pressure 💜", ar: "ضغط الأهل 💜" },
    choices: [
      {
        id: 1,
        text: { en: "Give it without conditions", ar: "أعطيه بدون أي شرط" },
        balanceDiff: -200,
        scoreDiff: -10,
        tags: ["social", "family", "goal_risk"],
        emoji: "💸",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Lend half, the rest later", ar: "أسلّفه النص والباقي بعدين" },
        balanceDiff: -100,
        scoreDiff: 10,
        tags: ["family", "smart_compromise"],
        emoji: "🤝",
        color: "border-purple-500",
      },
      {
        id: 3,
        text: { en: "Politely say I can't this month", ar: "أعتذر بأدب، الشهر هذا ما أقدر" },
        balanceDiff: 0,
        scoreDiff: 20,
        tags: ["restraint", "goal_protect"],
        emoji: "🙏",
        color: "border-blue-500",
      },
      {
        id: 4,
        text: { en: "Help him plan instead", ar: "أساعده يرتّب فلوسه بدل ما أعطيه" },
        balanceDiff: 0,
        scoreDiff: 25,
        tags: ["restraint", "smart_compromise", "family"],
        emoji: "🧠",
        color: "border-teal-500",
      },
    ],
  },
  {
    id: "bonus-received",
    category: "saving",
    triggers: ["saving"],
    scenario: {
      en: "You received an unexpected 800 SAR bonus. What's the move?",
      ar: "طاحت لك مكافأة ما توقعتها 800 ريال. وش السالفة؟",
    },
    risk: { en: "Decision moment ✨", ar: "لحظة قرار ✨" },
    choices: [
      {
        id: 1,
        text: { en: "Splurge on something fun", ar: "أصرفها على شي يونّسني" },
        balanceDiff: 200,
        scoreDiff: -15,
        tags: ["impulse", "shopping"],
        emoji: "🛍️",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Save it all to my goal", ar: "أحطها كلها على هدفي" },
        balanceDiff: 800,
        scoreDiff: 35,
        tags: ["saving", "goal_protect"],
        emoji: "🎯",
        color: "border-blue-500",
      },
      {
        id: 3,
        text: { en: "50/50 — half save, half enjoy", ar: "نص أحوّش ونص أستمتع" },
        balanceDiff: 400,
        scoreDiff: 25,
        tags: ["smart_compromise", "saving"],
        emoji: "⚖️",
        color: "border-purple-500",
      },
      {
        id: 4,
        text: { en: "Try a small investment", ar: "أجرّب استثمار صغير" },
        balanceDiff: 800,
        scoreDiff: 30,
        tags: ["investment", "saving"],
        emoji: "📈",
        color: "border-teal-500",
      },
    ],
  },
  {
    id: "subscription-renew",
    category: "subscription",
    triggers: ["shopping"],
    scenario: {
      en: "Netflix is renewing tomorrow — 56 SAR. You barely watched it this month.",
      ar: "نتفلكس بيجدّد بكرة — 56 ريال. بالعافية فتحته هالشهر.",
    },
    risk: { en: "Silent subscription drain 🩸", ar: "تسريب صامت من الاشتراكات 🩸" },
    choices: [
      {
        id: 1,
        text: { en: "Let it renew, might watch later", ar: "خلّه يجدّد، يمكن أتفرّج عليه بعدين" },
        balanceDiff: -56,
        scoreDiff: -10,
        tags: ["impulse", "shopping"],
        emoji: "😴",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Cancel and resubscribe later", ar: "ألغي الحين وأشترك بعدين لما أحتاجه" },
        balanceDiff: 0,
        scoreDiff: 25,
        tags: ["restraint", "saving"],
        emoji: "✂️",
        color: "border-blue-500",
      },
      {
        id: 3,
        text: { en: "Switch to a cheaper plan", ar: "أنزّل على باقة أرخص" },
        balanceDiff: -25,
        scoreDiff: 15,
        tags: ["smart_compromise", "saving"],
        emoji: "📉",
        color: "border-purple-500",
      },
      {
        id: 4,
        text: { en: "Share with family, split cost", ar: "أشاركه مع الأهل ونقسّم التكلفة" },
        balanceDiff: -20,
        scoreDiff: 20,
        tags: ["smart_compromise", "family"],
        emoji: "👨‍👩‍👧",
        color: "border-teal-500",
      },
    ],
  },
  {
    id: "crypto-fomo",
    category: "investment",
    triggers: ["social", "impulse", "investment"],
    scenario: {
      en: 'Group chat is hyping a new coin. "Easy 5x." Everyone\'s in.',
      ar: 'القروب قاعد يحمّس على عملة جديدة. "5 أضعاف مضمونة". كل الربع داخلين.',
    },
    risk: { en: "High-risk peer pressure ⚠️", ar: "ضغط الربع مخاطره عالية ⚠️" },
    choices: [
      {
        id: 1,
        text: { en: "YOLO 500 SAR in", ar: "أنزّل 500 ريال بدون ما أفكّر" },
        balanceDiff: -500,
        scoreDiff: -35,
        tags: ["impulse", "social", "goal_risk"],
        emoji: "🎲",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Research first, decide tomorrow", ar: "أقرأ عنها الأول وأقرر بكرة" },
        balanceDiff: 0,
        scoreDiff: 25,
        tags: ["restraint", "smart_compromise"],
        emoji: "🔬",
        color: "border-blue-500",
      },
      {
        id: 3,
        text: { en: "Stick to my real plan", ar: "ألتزم بخطتي وخلاص" },
        balanceDiff: 0,
        scoreDiff: 35,
        tags: ["restraint", "goal_protect"],
        emoji: "🛡️",
        color: "border-purple-500",
      },
      {
        id: 4,
        text: { en: "Try a tiny 50 SAR test", ar: "أجرّب بـ50 ريال بس" },
        balanceDiff: -50,
        scoreDiff: 5,
        tags: ["investment", "smart_compromise"],
        emoji: "🧪",
        color: "border-teal-500",
      },
    ],
    unlockedBy: { metric: "savingDiscipline", min: 55 },
  },
  {
    id: "sad-shopping",
    category: "emotional",
    triggers: ["emotional", "shopping"],
    scenario: {
      en: 'Rough day. Shein cart is calling. "Retail therapy" energy.',
      ar: 'يومك تعبان ومودك طايح. كرت شي إن قاعد يصارخك. مود "علاج بالتسوّق".',
    },
    risk: { en: "Emotional spending trigger 💔", ar: "محفّز صرف على المود 💔" },
    choices: [
      {
        id: 1,
        text: { en: "Checkout, treat myself", ar: "أكمّل الطلب وأدلّع نفسي" },
        balanceDiff: -240,
        scoreDiff: -25,
        tags: ["emotional", "impulse", "shopping"],
        emoji: "😢",
        color: "border-red-500",
      },
      {
        id: 2,
        text: { en: "Save the cart, walk first", ar: "أحفظ الكرت وأطلع أتمشّى الأول" },
        balanceDiff: 0,
        scoreDiff: 25,
        tags: ["restraint", "smart_compromise"],
        emoji: "🚶",
        color: "border-blue-500",
      },
      {
        id: 3,
        text: { en: "Call a friend instead", ar: "أتصل على ربيع لي بدالها" },
        balanceDiff: 0,
        scoreDiff: 30,
        tags: ["restraint", "goal_protect"],
        emoji: "☎️",
        color: "border-purple-500",
      },
      {
        id: 4,
        text: { en: "Buy 1 small thing, not 5", ar: "أشتري شي واحد صغير، مو خمسة" },
        balanceDiff: -45,
        scoreDiff: 15,
        tags: ["smart_compromise", "shopping"],
        emoji: "🎁",
        color: "border-teal-500",
      },
    ],
  },
];

export function getScenarioById(scenarioId: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.id === scenarioId);
}

export function getChoice(scenario: Scenario, choiceId: number): ScenarioChoice | undefined {
  return scenario.choices.find((c) => c.id === choiceId);
}
