// Demo-mode content generation — used only when ANTHROPIC_API_KEY is unset
// (see provider-factory.ts). Everything here is grounded in the real
// AiUserContext (real progress/behavior/habits/achievements data), never
// hardcoded placeholder text, and randomized per call so repeated requests
// don't produce identical output. No network calls, no LLM — pure functions
// over real data plus curated bilingual phrase banks.

import type { Journey } from "@workspace/db";
import type { AiUserContext } from "./context";
import type { AiLang } from "./ai-provider";
import type { GeneratedChallenge, Insights, Recommendations } from "./schemas";
import type { TARGET_METRICS, CHALLENGE_DIFFICULTIES } from "./schemas";

type TargetMetric = (typeof TARGET_METRICS)[number];
type Difficulty = (typeof CHALLENGE_DIFFICULTIES)[number];
type Bi = { en: string; ar: string };

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function pickN<T>(arr: readonly T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, arr.length));
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const JOURNEY_LABELS: Record<Journey, Bi> = {
  savings: { en: "Savings", ar: "الادخار" },
  spending_control: { en: "Spending Control", ar: "التحكم بالإنفاق" },
  budget_management: { en: "Budget Management", ar: "إدارة الميزانية" },
  financial_awareness: { en: "Financial Awareness", ar: "الوعي المالي" },
  goal_achievement: { en: "Goal Achievement", ar: "تحقيق الأهداف" },
  beginner_investor: { en: "Beginner Investor", ar: "المستثمر المبتدئ" },
};

const CATEGORY_LABELS: Record<string, Bi> = {
  food: { en: "food & delivery", ar: "الأكل والتوصيل" },
  social: { en: "social spending", ar: "الصرف الاجتماعي" },
  impulse: { en: "impulse buys", ar: "الشراء الاندفاعي" },
  emotional: { en: "mood spending", ar: "الصرف العاطفي" },
  investment: { en: "investing", ar: "الاستثمار" },
  saving: { en: "saving", ar: "الادخار" },
  subscription: { en: "subscriptions", ar: "الاشتراكات" },
};

// Returns a complete, drop-in noun phrase (already includes "journey"/"مسار"
// where appropriate) — callers interpolate it directly and never append
// "journey" themselves, so the null (no journey chosen yet) fallback never
// reads as a doubled-up "the your financial journey journey".
function journeyPhrase(journey: Journey | null, lang: AiLang): string {
  if (!journey) return lang === "ar" ? "رحلتك المالية" : "your financial journey";
  const label = JOURNEY_LABELS[journey][lang];
  return lang === "ar" ? `مسار ${label}` : `the ${label} journey`;
}

function categoryLabel(category: string | null, lang: AiLang): string {
  if (!category) return lang === "ar" ? "مصاريفك" : "your spending";
  return CATEGORY_LABELS[category]?.[lang] ?? category;
}

// ---------------------------------------------------------------------------
// Chat — intent detection + grounded composers
// ---------------------------------------------------------------------------

type ChatIntent = "greeting" | "savings" | "budget" | "goal" | "spending" | "streak" | "general";

const INTENT_KEYWORDS: Record<Exclude<ChatIntent, "general">, string[]> = {
  greeting: ["hi", "hello", "hey", "مرحبا", "هلا", "السلام", "صباح", "مساء"],
  savings: ["save", "saving", "ادخار", "احوش", "أحوش", "توفير"],
  budget: ["budget", "ميزانية", "مصروف", "spending plan"],
  goal: ["goal", "هدف", "أهداف", "target"],
  spending: ["spend", "impulse", "صرف", "اندفاع", "شراء"],
  streak: ["streak", "level", "progress", "مستوى", "تقدم", "ستريك", "سلسلة", "xp"],
};

function detectIntent(message: string): ChatIntent {
  const lower = message.toLowerCase();
  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) return intent as ChatIntent;
  }
  return "general";
}

function openings(lang: AiLang): string[] {
  return lang === "ar"
    ? ["خلّني أشوف وضعك.", "طيب، بناءً على بياناتك،", "أكيد، خليني أعطيك الصورة الكاملة.", "تمام، هذا وضعك الحالي:"]
    : ["Let's look at where you stand.", "Based on what I'm seeing in your data,", "Sure — here's the full picture.", "Alright, here's where things are at:"];
}

function closings(lang: AiLang): string[] {
  return lang === "ar"
    ? ["وش رأيك نبدأ فيها اليوم؟", "أنا معك خطوة بخطوة.", "استمر كذا وبتشوف الفرق قريب.", "أي سؤال ثاني، أنا هنا."]
    : ["Want to tackle that today?", "I've got your back on this one.", "Keep this up and you'll see it compound fast.", "Ask me anything else, anytime."];
}

function factSentences(context: AiUserContext, lang: AiLang): string[] {
  const { progress, behaviorProfile, mood } = context;
  const sentences: string[] = [];

  if (lang === "ar") {
    sentences.push(`أنت الحين مستوى ${progress.level} بـ${progress.xp} نقطة خبرة، وباقي لك ${progress.xpToNextLevel} للمستوى الجاي.`);
    if (progress.currentStreak > 0) {
      sentences.push(`عندك سلسلة ${progress.currentStreak} يوم متتالي — ${progress.currentStreak >= progress.longestStreak ? "هذا أطول سلسلة لك لين الحين!" : `أطول سلسلة وصلتها كانت ${progress.longestStreak} يوم.`}`);
    }
    if (behaviorProfile.topCategory) {
      sentences.push(`أكثر شي يستحوذ على صرفك هو ${categoryLabel(behaviorProfile.topCategory, lang)}.`);
    }
    if (behaviorProfile.savingDiscipline >= 60) {
      sentences.push(`انضباطك بالتوفير قوي (${behaviorProfile.savingDiscipline}/100) — استمر عليه.`);
    } else if (behaviorProfile.impulseRisk >= 55) {
      sentences.push(`لاحظت احتمال صرف اندفاعي عندك أعلى من المعتاد (${behaviorProfile.impulseRisk}/100).`);
    }
    if (context.habitsCompletedTotal > 0) {
      sentences.push(`أكملت ${context.habitsCompletedTotal} عادة يومية لين الحين — كل وحدة تبني نظام أقوى.`);
    }
    if (context.recentAchievements.length > 0) {
      sentences.push(`مبروك على إنجاز "${context.recentAchievements[0]!.title.ar}"!`);
    }
    sentences.push(`أنت الحين على ${journeyPhrase(progress.journey, lang)}، ومزاجك المالي الحين ${mood.tone === "positive" ? "إيجابي 🌟" : mood.tone === "danger" ? "محتاج انتباه" : mood.tone === "warning" ? "فيه تنبيه بسيط" : "متوازن"}.`);
  } else {
    sentences.push(`You're level ${progress.level} with ${progress.xp} XP — ${progress.xpToNextLevel} XP to your next level.`);
    if (progress.currentStreak > 0) {
      sentences.push(`You're on a ${progress.currentStreak}-day streak — ${progress.currentStreak >= progress.longestStreak ? "that's your longest yet!" : `your record so far is ${progress.longestStreak} days.`}`);
    }
    if (behaviorProfile.topCategory) {
      sentences.push(`Your biggest spending category right now is ${categoryLabel(behaviorProfile.topCategory, lang)}.`);
    }
    if (behaviorProfile.savingDiscipline >= 60) {
      sentences.push(`Your saving discipline is strong (${behaviorProfile.savingDiscipline}/100) — keep that up.`);
    } else if (behaviorProfile.impulseRisk >= 55) {
      sentences.push(`I'm seeing higher-than-average impulse risk in your recent choices (${behaviorProfile.impulseRisk}/100).`);
    }
    if (context.habitsCompletedTotal > 0) {
      sentences.push(`You've completed ${context.habitsCompletedTotal} daily habits so far — each one compounds.`);
    }
    if (context.recentAchievements.length > 0) {
      sentences.push(`Nice work unlocking "${context.recentAchievements[0]!.title.en}"!`);
    }
    sentences.push(`You're on ${journeyPhrase(progress.journey, lang)}, and your financial mood right now reads ${mood.tone}.`);
  }

  return sentences;
}

function composeGeneral(context: AiUserContext, lang: AiLang): string {
  const facts = pickN(factSentences(context, lang), randomInt(2, 3));
  return [pick(openings(lang)), ...facts, pick(closings(lang))].join(" ");
}

function composeGreeting(context: AiUserContext, lang: AiLang): string {
  const { progress } = context;
  const line =
    lang === "ar"
      ? pick([
          `هلا! زين شفتك. أنت الحين مستوى ${progress.level} وعندك سلسلة ${progress.currentStreak} يوم — وش تبي نشتغل عليه اليوم؟`,
          `مرحباً بك! تقدمك ممتاز لين الحين (${progress.xp} نقطة خبرة). كيف أقدر أساعدك اليوم؟`,
          `أهلاً! جاهز أساعدك في ${journeyPhrase(progress.journey, lang)}. عندك سؤال معيّن؟`,
        ])
      : pick([
          `Hey there! Good to see you. You're level ${progress.level} with a ${progress.currentStreak}-day streak — what should we work on today?`,
          `Welcome back! Your progress looks solid so far (${progress.xp} XP). How can I help today?`,
          `Hi! Ready to help with ${journeyPhrase(progress.journey, lang)}. What's on your mind?`,
        ]);
  return line;
}

const CHAT_COMPOSERS: Record<ChatIntent, (context: AiUserContext, lang: AiLang) => string> = {
  greeting: composeGreeting,
  general: composeGeneral,
  savings: (context, lang) => {
    const { behaviorProfile, progress } = context;
    const opener =
      lang === "ar"
        ? pick([`بخصوص التوفير — انضباطك الحالي ${behaviorProfile.savingDiscipline}/100.`, `التوفير جزء مهم من مسارك. خلني أعطيك الصورة:`])
        : pick([`On saving — your current discipline score is ${behaviorProfile.savingDiscipline}/100.`, `Saving is a big part of your journey. Here's where you stand:`]);
    const tip =
      behaviorProfile.savingDiscipline >= 60
        ? lang === "ar"
          ? "أنت فعلاً منضبط، جرّب ترفع نسبة التحويل التلقائي للتوفير كل شهر شوي شوي."
          : "You're already disciplined — try nudging your automatic savings rate up a little each month."
        : lang === "ar"
          ? `جرّب قاعدة الـ24 ساعة: قبل أي شراء غير ضروري، انتظر يوم كامل. مع رصيدك الحالي ${progress.virtualBalance} ريال، كل مبلغ توفّره يفرق.`
          : `Try the 24-hour rule: wait a full day before any non-essential purchase. With your current balance at ${progress.virtualBalance} SAR, every bit you hold onto adds up.`;
    return `${opener} ${tip} ${pick(closings(lang))}`;
  },
  budget: (context, lang) => {
    const { progress, behaviorProfile } = context;
    const opener =
      lang === "ar"
        ? `ميزانيتك مرتبطة بـ"${journeyPhrase(progress.journey, lang)}" اللي اخترته.`
        : `Your budget ties directly into "${journeyPhrase(progress.journey, lang)}" you picked.`;
    const detail =
      behaviorProfile.topCategory
        ? lang === "ar"
          ? `أكبر بند عندك هو ${categoryLabel(behaviorProfile.topCategory, lang)} — لو تحط له سقف شهري واضح بيساعدك كثير.`
          : `Your largest category is ${categoryLabel(behaviorProfile.topCategory, lang)} — setting a clear monthly cap on it would help a lot.`
        : lang === "ar"
          ? "ما عندي بعد بيانات كافية عن فئة صرف محددة، جاوب على كم تحدي عشان أقدر أحلل أدق."
          : "I don't have enough category data yet — complete a few more challenges and I'll be able to pinpoint this better.";
    return `${opener} ${detail} ${pick(closings(lang))}`;
  },
  goal: (context, lang) => {
    const { progress } = context;
    const line =
      lang === "ar"
        ? `أنت بمرحلة "${progress.stage === "beginning" ? "البداية" : progress.stage === "growth" ? "النمو" : progress.stage === "commitment" ? "الالتزام" : "الإنجاز"}" من مسارك. باقي لك ${progress.xpToNextLevel} نقطة خبرة للمستوى الجاي — هدف قريب وواقعي.`
        : `You're in the "${progress.stage}" stage of your journey. You need ${progress.xpToNextLevel} more XP for the next level — a close, realistic target.`;
    return `${line} ${pick(closings(lang))}`;
  },
  spending: (context, lang) => {
    const { behaviorProfile } = context;
    const line =
      behaviorProfile.impulseRisk >= 50
        ? lang === "ar"
          ? `احتمال الاندفاع عندك ${behaviorProfile.impulseRisk}/100 — أعلى من المتوسط شوي. المرة الجاية اللي تحس فيها برغبة شراء فجائية، جرّب تسأل نفسك: "بحتاجها بعد 3 أيام؟"`
          : `Your impulse risk sits at ${behaviorProfile.impulseRisk}/100 — a bit above average. Next time you feel a sudden urge to buy, try asking "will I still want this in 3 days?"`
        : lang === "ar"
          ? `احتمال الاندفاع عندك منخفض نسبياً (${behaviorProfile.impulseRisk}/100) — استمر على نفس النهج.`
          : `Your impulse risk is relatively low (${behaviorProfile.impulseRisk}/100) — keep doing what you're doing.`;
    return `${line} ${pick(closings(lang))}`;
  },
  streak: (context, lang) => {
    const { progress } = context;
    const line =
      lang === "ar"
        ? `سلسلتك الحالية ${progress.currentStreak} يوم، وأطول سلسلة وصلتها ${progress.longestStreak} يوم. كل يوم نشاط (تحدي أو عادة) يحافظ عليها.`
        : `Your current streak is ${progress.currentStreak} days, best ever ${progress.longestStreak}. Any activity today — a challenge or a habit — keeps it alive.`;
    return `${line} ${pick(closings(lang))}`;
  },
};

export function generateDemoChatReply(userMessage: string, context: AiUserContext, lang: AiLang): string {
  const intent = detectIntent(userMessage);
  return CHAT_COMPOSERS[intent](context, lang);
}

// ---------------------------------------------------------------------------
// Coaching check-in — proactive, mood-toned
// ---------------------------------------------------------------------------

export function generateDemoCoachingMessage(context: AiUserContext, lang: AiLang): string {
  const { progress, mood } = context;
  const facts = pickN(factSentences(context, lang), 2);

  const opener =
    mood.tone === "positive"
      ? pick(
          lang === "ar"
            ? ["فخور فيك! 🌟", "شغلك ممتاز هالفترة.", "أداءك يستحق الإشادة."]
            : ["Proud of you! 🌟", "You're doing great lately.", "Your performance deserves a shoutout."],
        )
      : mood.tone === "danger" || mood.tone === "warning"
        ? pick(
            lang === "ar"
              ? ["خلني أذكّرك بشي مهم:", "ما شفت نشاط كثير الفترة الأخيرة —", "وقت الرجعة! هذا وضعك:"]
              : ["Quick reminder:", "I noticed things have slowed down a bit —", "Time for a comeback! Here's where you're at:"],
          )
        : pick(
            lang === "ar"
              ? ["تحديث سريع عن تقدمك:", "خلني أعطيك ملخص اليوم:"]
              : ["Quick progress update:", "Here's your check-in for today:"],
          );

  const closer =
    lang === "ar"
      ? pick(["كمّل بنفس الروح!", "أنا معك في كل خطوة.", "خطوة صغيرة اليوم = فرق كبير بكرة."])
      : pick(["Keep that energy up!", "I'm with you every step.", "One small step today compounds tomorrow."]);

  return [opener, ...facts, closer].join(" ");
}

// ---------------------------------------------------------------------------
// Insights — signal-gated candidate pool, 2-4 selected at random
// ---------------------------------------------------------------------------

type InsightCandidate = Insights["insights"][number];

export function generateDemoInsights(context: AiUserContext, lang: AiLang): Insights {
  const { progress, behaviorProfile, patterns, habitsCompletedTotal, recentAchievements, completedChallengesCount } = context;
  const candidates: InsightCandidate[] = [];

  if (behaviorProfile.topCategory) {
    candidates.push({
      title: lang === "ar" ? "أكبر بند صرف" : "Top spending category",
      message:
        lang === "ar"
          ? `${categoryLabel(behaviorProfile.topCategory, lang)} يستحوذ على أكبر جزء من قراراتك المسجّلة. تتبّعه عن قرب أسبوعين وشوف الفرق.`
          : `${categoryLabel(behaviorProfile.topCategory, lang)} shows up most often in your recorded decisions. Track it closely for two weeks and see what changes.`,
      severity: behaviorProfile.impulseRisk >= 55 ? "risk" : "watch",
    });
  }

  if (behaviorProfile.savingDiscipline >= 60) {
    candidates.push({
      title: lang === "ar" ? "انضباط توفير قوي" : "Strong saving discipline",
      message:
        lang === "ar"
          ? `نتيجة انضباطك بالتوفير ${behaviorProfile.savingDiscipline}/100 — من أعلى ما شفناه. استمر على هالنهج.`
          : `Your saving discipline score is ${behaviorProfile.savingDiscipline}/100 — one of the stronger signals in your profile. Keep it up.`,
      severity: "good",
    });
  } else if (behaviorProfile.impulseRisk >= 55) {
    candidates.push({
      title: lang === "ar" ? "نمط اندفاعي متكرر" : "Recurring impulse pattern",
      message:
        lang === "ar"
          ? `احتمال الصرف الاندفاعي عندك ${behaviorProfile.impulseRisk}/100. أغلب هالقرارات تصير في لحظات محددة — لاحظها قبل ما تصير.`
          : `Your impulse-spending risk sits at ${behaviorProfile.impulseRisk}/100. Most of these decisions happen in predictable moments — catching them before they happen is the lever here.`,
      severity: "risk",
    });
  }

  if (patterns.some((p) => p.id === "social-pressure")) {
    candidates.push({
      title: lang === "ar" ? "ضغط اجتماعي على قراراتك" : "Social pressure showing up",
      message:
        lang === "ar"
          ? "عدد من قراراتك الأخيرة مرتبطة بمواقف اجتماعية. اقتراح مكان أرخص أو التعذّر بأدب خيارات صحية، مو ضعف."
          : "Several recent decisions were tied to social situations. Suggesting a cheaper option or politely opting out is a strength, not a weakness.",
      severity: "watch",
    });
  }

  if (patterns.some((p) => p.id === "emotional-spending")) {
    candidates.push({
      title: lang === "ar" ? "صرف مرتبط بالمزاج" : "Mood-linked spending",
      message:
        lang === "ar"
          ? "لاحظت أكثر من قرار صرف جاء وقت مزاج متعب. جرّب بديل غير الشراء (مشي، مكالمة صديق) قبل القرار."
          : "More than one spending decision lined up with a rough mood. Try a non-spending outlet (a walk, calling a friend) before deciding.",
      severity: "risk",
    });
  }

  if (progress.currentStreak >= 3) {
    candidates.push({
      title: lang === "ar" ? "سلسلة نشطة" : "Active streak",
      message:
        lang === "ar"
          ? `${progress.currentStreak} يوم متتالي من النشاط. أطول سلسلة وصلتها ${progress.longestStreak} — هذا زخم حقيقي.`
          : `${progress.currentStreak} days active in a row, best ever ${progress.longestStreak}. That's real momentum.`,
      severity: "good",
    });
  }

  if (habitsCompletedTotal >= 3) {
    candidates.push({
      title: lang === "ar" ? "عادات يومية تترسّخ" : "Daily habits taking hold",
      message:
        lang === "ar"
          ? `أكملت ${habitsCompletedTotal} عادة يومية لين الحين. العادات الصغيرة المتكررة أقوى من أي قرار كبير مرة وحدة.`
          : `You've completed ${habitsCompletedTotal} daily habits so far. Small, repeated habits beat any single big decision.`,
      severity: "good",
    });
  }

  if (recentAchievements.length > 0) {
    candidates.push({
      title: lang === "ar" ? "إنجاز جديد" : "Fresh achievement",
      message:
        lang === "ar"
          ? `فتحت "${recentAchievements[0]!.title.ar}" مؤخراً — علامة على التزام حقيقي، مو صدفة.`
          : `You recently unlocked "${recentAchievements[0]!.title.en}" — that's consistency showing up, not luck.`,
      severity: "good",
    });
  }

  if (completedChallengesCount === 0) {
    candidates.push({
      title: lang === "ar" ? "بداية رحلتك" : "Just getting started",
      message: pick(
        lang === "ar"
          ? [
              "لسا ما أكملت تحدي. أول تحدي يبني أول نقطة بيانات حقيقية عن سلوكك.",
              "كل رحلة تبدأ بقرار واحد. أول تحدي لك بينتظرك بشاشة التحديات.",
            ]
          : [
              "You haven't completed a challenge yet. The first one builds the first real data point about your behavior.",
              "Every journey starts with one decision. Your first challenge is waiting on the Challenges screen.",
            ],
      ),
      severity: "watch",
    });
  }

  // Always-relevant, so a brand-new user still gets real selection variety
  // (not just phrasing variety) instead of the same 2 candidates every time.
  candidates.push({
    title: lang === "ar" ? "نظرة عامة على المستوى" : "Level overview",
    message: pick(
      lang === "ar"
        ? [
            `أنت مستوى ${progress.level} بـ${progress.xp} نقطة خبرة على ${journeyPhrase(progress.journey, lang)}. باقي ${progress.xpToNextLevel} نقطة للمستوى الجاي.`,
            `تقدمك الحين: مستوى ${progress.level}، ${progress.xp} نقطة خبرة إجمالي. ${progress.xpToNextLevel} نقطة بس وتوصل للمستوى الجاي.`,
          ]
        : [
            `You're level ${progress.level} with ${progress.xp} XP on ${journeyPhrase(progress.journey, lang)} — ${progress.xpToNextLevel} XP from the next level.`,
            `Current standing: level ${progress.level}, ${progress.xp} total XP. Just ${progress.xpToNextLevel} XP from leveling up.`,
          ],
    ),
    severity: "watch",
  });

  candidates.push({
    title: lang === "ar" ? "التركيز على مسارك" : "Journey focus",
    message: pick(
      lang === "ar"
        ? [
            `أنت الحين على ${journeyPhrase(progress.journey, lang)} — كل قرار وعادة صغيرة تبنيه يوم بعد يوم.`,
            `${journeyPhrase(progress.journey, lang)} يبني نفسه بالتراكم، مو بقرار واحد كبير.`,
          ]
        : [
            `You're currently on ${journeyPhrase(progress.journey, lang)} — every decision and small habit builds it day by day.`,
            `${journeyPhrase(progress.journey, lang)} compounds from small, repeated choices, not one big decision.`,
          ],
    ),
    severity: "watch",
  });

  const count = Math.min(candidates.length, randomInt(2, 4));
  return { insights: pickN(candidates, count) };
}

// ---------------------------------------------------------------------------
// Recommendations — 1-3 concrete next actions
// ---------------------------------------------------------------------------

type RecommendationCandidate = Recommendations["recommendations"][number];

export function generateDemoRecommendations(context: AiUserContext, lang: AiLang): Recommendations {
  const { progress, behaviorProfile, habitsCompletedTotal } = context;
  const candidates: RecommendationCandidate[] = [];

  if (behaviorProfile.impulseRisk >= 50) {
    candidates.push({
      title: lang === "ar" ? "طبّق قاعدة الـ24 ساعة" : "Apply the 24-hour rule",
      action:
        lang === "ar"
          ? "قبل أي شراء غير ضروري فوق 50 ريال، انتظر يوم كامل قبل ما تأكد الطلب."
          : "Before any non-essential purchase over 50 SAR, wait a full day before confirming it.",
      reason:
        lang === "ar"
          ? `احتمال الاندفاع عندك ${behaviorProfile.impulseRisk}/100 — هذا يقطع القرار اللحظي.`
          : `Your impulse risk is ${behaviorProfile.impulseRisk}/100 — this interrupts the in-the-moment decision.`,
    });
  }

  if (behaviorProfile.savingDiscipline < 50) {
    candidates.push({
      title: lang === "ar" ? "خصّص مبلغ ثابت للتوفير" : "Set a fixed saving amount",
      action:
        lang === "ar"
          ? "حدد مبلغ صغير وثابت تحوّشه كل ما تكمل تحدي، حتى لو 10 ريال."
          : "Pick a small, fixed amount to set aside every time you complete a challenge, even 10 SAR.",
      reason:
        lang === "ar"
          ? "الاتساق أهم من المبلغ في بناء عادة التوفير."
          : "Consistency matters more than the amount when building a saving habit.",
    });
  }

  if (progress.currentStreak === 0) {
    candidates.push({
      title: lang === "ar" ? "ابدأ سلسلة اليوم" : "Start a streak today",
      action:
        lang === "ar"
          ? "أكمل تحدي واحد أو عادة واحدة اليوم لتبدأ سلسلة جديدة."
          : "Complete one challenge or one habit today to kick off a new streak.",
      reason:
        lang === "ar"
          ? "السلسلة تبني زخم — وأطول سلسلة سجّلتها كانت " + progress.longestStreak + " يوم."
          : `Streaks build momentum — your best ever was ${progress.longestStreak} days.`,
    });
  } else if (progress.currentStreak < 7) {
    candidates.push({
      title: lang === "ar" ? "استهدف أسبوع كامل" : "Aim for a full week",
      action:
        lang === "ar"
          ? `أنت على ${progress.currentStreak} يوم — كمّل ${7 - progress.currentStreak} يوم إضافي لتفتح إنجاز الأسبوع.`
          : `You're at ${progress.currentStreak} days — ${7 - progress.currentStreak} more unlocks the week-streak achievement.`,
      reason: lang === "ar" ? "قريب من إنجاز حقيقي." : "You're close to a real milestone.",
    });
  }

  if (habitsCompletedTotal === 0) {
    candidates.push({
      title: lang === "ar" ? "جرّب عادة يومية اليوم" : "Try one daily habit today",
      action:
        lang === "ar"
          ? "افتح شاشة العادات وأكمل عادة وحدة بسيطة."
          : "Open the Habits screen and complete one simple habit.",
      reason:
        lang === "ar"
          ? "العادات الصغيرة اليومية أقوى مؤشر طويل المدى من أي قرار مرة وحدة."
          : "Small daily habits are a stronger long-term signal than any single decision.",
    });
  }

  if (behaviorProfile.topCategory) {
    candidates.push({
      title: lang === "ar" ? `راقب ${categoryLabel(behaviorProfile.topCategory, lang)}` : `Watch ${categoryLabel(behaviorProfile.topCategory, lang)}`,
      action:
        lang === "ar"
          ? "حدد سقف أسبوعي لهذا البند وتابعه بشاشة التقويم."
          : "Set a weekly cap for this category and track it on the Calendar screen.",
      reason:
        lang === "ar"
          ? "هذا أكبر بند بقراراتك المسجّلة الحين."
          : "This is currently the largest category in your recorded decisions.",
    });
  }

  // Fallback so there's always at least one recommendation.
  candidates.push({
    title: lang === "ar" ? "كمّل تحدي اليوم" : "Complete today's challenge",
    action: lang === "ar" ? "افتح شاشة التحديات وخذ قرارك القادم." : "Open the Challenges screen and make your next decision.",
    reason:
      lang === "ar"
        ? `باقي لك ${progress.xpToNextLevel} نقطة خبرة بس للمستوى الجاي.`
        : `You're only ${progress.xpToNextLevel} XP from your next level.`,
  });

  const count = Math.min(candidates.length, randomInt(1, 3));
  return { recommendations: pickN(candidates, count) };
}

// ---------------------------------------------------------------------------
// Daily/weekly AI-curated challenge
// ---------------------------------------------------------------------------

interface ChallengeTemplate {
  title: Bi;
  description: Bi;
}

const CHALLENGE_TEMPLATES: Record<TargetMetric, ChallengeTemplate[]> = {
  reduce_impulse_spending: [
    {
      title: { en: "The 24-hour pause", ar: "وقفة الـ24 ساعة" },
      description: {
        en: "Before any non-essential purchase today, wait 24 hours. If you still want it tomorrow, it's a real decision, not an impulse.",
        ar: "قبل أي مشترى غير ضروري اليوم، انتظر 24 ساعة. لو لسا تبيه بكرة، يبقى قرار حقيقي مو اندفاع.",
      },
    },
    {
      title: { en: "Cart, don't checkout", ar: "سلّة، بدون دفع" },
      description: {
        en: "Add anything you want to buy to a cart or wishlist today, but don't check out. Review it tomorrow with a clear head.",
        ar: "ضيف أي شي تبي تشتريه اليوم للسلة أو المفضلة، بدون ما تدفع. راجعه بكرة برأس صافي.",
      },
    },
  ],
  increase_saving: [
    {
      title: { en: "Save before you spend", ar: "حوّش قبل ما تصرف" },
      description: {
        en: "Set aside a fixed small amount the moment you receive any money today, before spending on anything else.",
        ar: "جنّب مبلغ صغير وثابت أول ما توصلك أي فلوس اليوم، قبل لا تصرف على أي شي.",
      },
    },
    {
      title: { en: "Round-up challenge", ar: "تحدي التقريب" },
      description: {
        en: "For every purchase today, round up to the nearest 10 SAR and save the difference.",
        ar: "كل عملية شراء اليوم، قرّب لأقرب 10 ريال وحوّش الفرق.",
      },
    },
  ],
  protect_goals: [
    {
      title: { en: "Goal check-in", ar: "متابعة هدفك" },
      description: {
        en: "Before any purchase today, ask yourself: does this move me closer to my goal or further from it?",
        ar: "قبل أي شراء اليوم، اسأل نفسك: هذا يقربني من هدفي ولا يبعّدني عنه؟",
      },
    },
  ],
  reduce_social_spending: [
    {
      title: { en: "Suggest, don't just follow", ar: "اقترح، ولا تتبع بس" },
      description: {
        en: "If friends suggest spending today, propose a cheaper alternative once before agreeing to the original plan.",
        ar: "لو ربعك اقترحوا صرف اليوم، اقترح بديل أرخص مرة قبل لا توافق على الخطة الأصلية.",
      },
    },
  ],
  reduce_emotional_spending: [
    {
      title: { en: "Feel it, don't buy it", ar: "حسّها، ما تشتريها" },
      description: {
        en: "If you feel the urge to shop for comfort today, wait 15 minutes and try a free alternative first — a walk, music, calling someone.",
        ar: "لو حسّيت برغبة تسوّق عشان تحسّن مزاجك اليوم، انتظر 15 دقيقة وجرّب بديل مجاني أول — مشي، موسيقى، تتصل على حد.",
      },
    },
  ],
  build_streak: [
    {
      title: { en: "Just show up today", ar: "بس احضر اليوم" },
      description: {
        en: "Complete one challenge or one habit today — the goal is simply keeping the streak alive, nothing more.",
        ar: "أكمل تحدي واحد أو عادة واحدة اليوم — الهدف بس تحافظ على سلسلتك، مو أكثر.",
      },
    },
  ],
};

function pickWeakestMetric(context: AiUserContext): TargetMetric {
  const { behaviorProfile, progress, activeAiChallenges } = context;
  const used = new Set(activeAiChallenges.map((c) => c.title));

  const candidates: { metric: TargetMetric; weight: number }[] = [
    { metric: "reduce_impulse_spending", weight: behaviorProfile.impulseRisk },
    { metric: "reduce_social_spending", weight: behaviorProfile.socialPressure },
    { metric: "increase_saving", weight: 100 - behaviorProfile.savingDiscipline },
    { metric: "protect_goals", weight: 100 - behaviorProfile.goalCommitment },
    { metric: "reduce_emotional_spending", weight: behaviorProfile.emotionalTrigger !== "none" ? 70 : 20 },
    { metric: "build_streak", weight: progress.currentStreak === 0 ? 80 : 30 },
  ];

  candidates.sort((a, b) => b.weight - a.weight);
  // Skip metrics that would just repeat a currently-active title's flavor.
  const top = candidates.find((c) => !used.has(c.metric)) ?? candidates[0]!;
  return top.metric;
}

function difficultyForLevel(level: number): Difficulty {
  if (level >= 8) return "hard";
  if (level >= 4) return "medium";
  return "easy";
}

export function generateDemoChallenge(context: AiUserContext, lang: AiLang): GeneratedChallenge {
  const metric = pickWeakestMetric(context);
  const template = pick(CHALLENGE_TEMPLATES[metric]);
  return {
    title: template.title[lang],
    description: template.description[lang],
    targetMetric: metric,
    difficulty: difficultyForLevel(context.progress.level),
  };
}
