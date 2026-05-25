import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Lang = 'en' | 'ar';

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Lang, Record<string, string>> = {
  en: {
    // Home
    'home.line1': "Money isn't the problem.",
    'home.line2': 'Habits are.',
    'home.sub': 'A gamified financial coach that turns spending habits into smarter decisions.',
    'home.cta': 'Start the Journey',
    'home.feat1_title': 'Safe Training First',
    'home.feat1_desc': 'Start with virtual-money challenges to build confidence without risk.',
    'home.feat2_title': 'Know Your Money Persona',
    'home.feat2_desc': 'Discover how you really spend — and why.',
    'home.feat3_title': 'Real Mode. Real Growth.',
    'home.feat3_desc': 'Connect your bank and turn insights into real financial wins.',
    'home.banks_link': 'See why banks love us →',
    'home.microcopy': 'Financial glow up loading…',

    // Quiz
    'quiz.label': 'QUESTION',
    'quiz.of': 'of',
    'quiz.subtitle': 'Your choices shape your financial personality.',
    'quiz.result_label': 'Your Financial Persona',
    'quiz.result_cta': 'Start Training',
    'quiz.result_trait': 'Type',
    'quiz.q1': 'If you receive 500 SAR, what do you do first?',
    'quiz.q1.a': 'Save it all',
    'quiz.q1.b': 'Spend some',
    'quiz.q1.c': 'Invest it',
    'quiz.q1.d': 'Give to family',
    'quiz.q2': 'You see a limited-time sale on something you want. What happens?',
    'quiz.q2.a': 'Buy immediately',
    'quiz.q2.b': 'Wait and think',
    'quiz.q2.c': 'Skip it',
    'quiz.q2.d': 'Compare prices',
    'quiz.q3': 'Friends invite you to an expensive dinner before end of month. What do you choose?',
    'quiz.q3.a': 'Go anyway',
    'quiz.q3.b': 'Suggest cheaper place',
    'quiz.q3.c': 'Skip and stay in',
    'quiz.q3.d': 'Pay and feel guilty',
    'quiz.q4': 'Do you usually track your spending?',
    'quiz.q4.a': 'Always',
    'quiz.q4.b': 'Sometimes',
    'quiz.q4.c': 'Rarely',
    'quiz.q4.d': 'Never',
    'quiz.q5': 'What financial goal matters most to you?',
    'quiz.q5.a': 'Emergency fund',
    'quiz.q5.b': 'Travel',
    'quiz.q5.c': 'New phone/gadget',
    'quiz.q5.d': 'Investment',

    // Personalities
    'persona.queen.label': 'Queen of Saving',
    'persona.queen.trait': 'Saver',
    'persona.queen.desc': 'Disciplined, goal-oriented, and absolutely unshakeable. Your future self will thank you every single day.',
    'persona.emotional.label': 'Emotional Spender',
    'persona.emotional.trait': 'Social',
    'persona.emotional.desc': 'Impulsive, socially driven, and full of heart. You live for connections — just maybe not the credit card ones.',
    'persona.balanced.label': 'Balanced Boss',
    'persona.balanced.trait': 'Strategic',
    'persona.balanced.desc': 'Thoughtful, strategic, and cool under pressure. You know when to hold and when to go all in.',
    'persona.yolo.label': 'YOLO Buyer',
    'persona.yolo.trait': 'Bold',
    'persona.yolo.desc': "Spontaneous, fearless, and you live for now. Every day is payday — let's channel that energy smartly.",

    // Dashboard
    'dashboard.balance': 'BALANCE',
    'dashboard.score': 'SCORE',
    'dashboard.streak': 'STREAK',
    'dashboard.days': 'days',
    'dashboard.badges': 'Badges',
    'dashboard.goal_label': 'CURRENT GOAL',
    'dashboard.goal_title': 'Save for a new phone',
    'dashboard.goal_pct': '57% there 📱',
    'dashboard.cta': "Start Today's Challenge",
    'dashboard.xp_banner': 'Smart Decision Bonus! 🎯',
    'dashboard.beginner': 'The Beginner',
    'dashboard.microcopy': 'Locked in 🔒',
    'profile.title': 'Behavioral Profile',
    'profile.sub': 'How your money brain actually works',
    'profile.impulse': 'Impulse Spending Risk',
    'profile.social': 'Social Pressure Influence',
    'profile.goal': 'Goal Commitment',
    'profile.saving': 'Saving Discipline',
    'profile.trigger': 'Top Spending Trigger',
    'profile.coach_pulse': 'Coach Pulse',
    'profile.analyzing': 'Analyzing your patterns…',

    // Challenge
    'challenge.label': "TODAY'S CHALLENGE",
    'challenge.scenario': "Your friends invited you to a trendy new restaurant, but you've been saving hard for your new phone.",
    'challenge.risk': 'Your phone goal is at risk 📱',
    'challenge.c1': 'Go and spend 180 SAR',
    'challenge.c2': 'Suggest a cheaper place',
    'challenge.c3': 'Skip and save',
    'challenge.c4': 'Use your savings buffer',
    'challenge.msg1': 'Your wallet just screamed. Rethink this one 😬',
    'challenge.sub1': 'That impulse buy almost got you.',
    'challenge.msg2': 'Good balance! Protected your goal without killing the vibe 🎉',
    'challenge.sub2': 'Main character behavior.',
    'challenge.msg3': 'Okayyy financially responsible era 👀',
    'challenge.sub3': 'Your future self is proud 😭',
    'challenge.msg4': 'Smart use of buffers! Financial maturity unlocked 🧠',
    'challenge.sub4': 'Wallet survived another day 🔥',
    'challenge.balance': 'BALANCE',
    'challenge.score_label': 'SCORE',
    'challenge.continue': 'Continue',
    'challenge.microcopy': 'Discipline era activated',

    // Unlock
    'unlock.badge': 'Level 3 Achieved',
    'unlock.title': 'Real Mode Unlocked',
    'unlock.message': "You've proven financial awareness. Ready for the real world?",
    'unlock.trust': 'FinQuest does NOT control your money. It only analyzes behavior and gives smart nudges.',
    'unlock.f1': 'Spending Insights',
    'unlock.f2': 'Smart Alerts',
    'unlock.f3': 'Goal Tracking',
    'unlock.f4': 'AI Financial Coach',
    'unlock.f5': 'Weekly Summary',
    'unlock.f6': 'Bank-Grade Security',
    'unlock.cta': 'Explore Real Mode →',
    'unlock.skip': 'Continue Training',

    // Insights
    'insights.this_month': 'This Month',
    'insights.vs_last': '+12% vs last month',
    'insights.total': 'Total',
    'insights.food': 'Food',
    'insights.shopping': 'Shopping',
    'insights.subs': 'Subs',
    'insights.transport': 'Transport',
    'insights.other': 'Other',
    'insights.goal_label': 'ACTIVE GOAL',
    'insights.goal_title': 'Phone Goal',
    'insights.goal_remaining': '520 SAR to go 🎯',
    'insights.nudges_title': 'AI Coach Nudges',
    'insights.nudge1': "You spent 35% more on food this week 🍔 — you okay?",
    'insights.nudge2': "You're 57% to your phone goal! Don't let one impulse buy ruin the streak 💪",
    'insights.nudge3': "3 subscriptions detected. Want to review them? 🔍",
    'insights.all_done': "All caught up! You're doing great. 🌟",

    // Banks
    'banks.badge': 'B2B2C Model',
    'banks.title': 'Why Banks Love',
    'banks.sub': 'The financial literacy layer for the next generation of banking customers.',
    'banks.age': 'Target Age',
    'banks.engage': 'Engagement',
    'banks.improved': 'Improved',
    'banks.wl': 'White-Label Ready',
    'banks.wl_placeholder': 'Your Bank',
    'banks.cta': 'Request a Demo',
    'banks.disclaimer': 'NO COMMITMENT REQUIRED',
    'banks.p1_title': 'Increases youth engagement',
    'banks.p1_desc': "Gamification keeps Gen Z checking their app daily, not just on payday.",
    'banks.p2_title': 'Builds future customers',
    'banks.p2_desc': 'Catch them early, build trust, and transition them to real credit products.',
    'banks.p3_title': 'Supports financial literacy',
    'banks.p3_desc': 'Meets CSR goals while delivering tangible product value.',
    'banks.p4_title': 'Modern brand image',
    'banks.p4_desc': "Sheds the 'boring bank' stereotype with a UI that feels like TikTok.",
    'banks.p5_title': 'Behavioral data',
    'banks.p5_desc': 'Understand spending psychology before extending credit lines.',

    // Recap
    'recap.label': 'WEEK 12 RECAP',
    'recap.s1_title': 'Your Week in Numbers',
    'recap.s1_stat1': '4 impulse buys avoided',
    'recap.s1_stat2': '6-day savings streak',
    'recap.s1_stat3': 'Monday — most responsible',
    'recap.s1_stat4': 'Thursday — mood spender alert',
    'recap.s2_label': 'Biggest Category',
    'recap.s2_title': 'Food',
    'recap.s2_amount': '780 SAR · 33% of spending',
    'recap.s2_change': '↑ 35% more than last week',
    'recap.s3_label': 'Win of the Week',
    'recap.s3_title': 'You saved 320 SAR this week',
    'recap.s3_quote': '"Okayyy financially responsible era 👀"',
    'recap.s4_label': 'Your FinQuest Score',
    'recap.s4_rank': 'Top 15% of all users 🌟',
    'recap.s5_title': 'Your week was on fire.',
    'recap.s5_sub': 'Keep the streak alive and hit your phone goal next week.',
    'recap.share': 'Share Recap',
    'recap.dashboard': 'Back to Dashboard',

    // Nav
    'nav.home': 'Home',
    'nav.training': 'Training',
    'nav.quest': 'Quest',
    'nav.recap': 'Recap',
    'nav.insights': 'Insights',
  },

  ar: {
    // Home
    'home.hook1': 'جيل كامل يقرّر قرارات مالية كل يوم.',
    'home.line1': 'المشكلة مو بالفلوس...',
    'home.line2': 'المشكلة بعاداتنا معاها.',
    'home.sub': 'كوتش مالي تفاعلي يحوّل عاداتك بالصرف لقرارات أذكى.',
    'home.cta': 'يلا نبدأ',
    'home.feat1_title': 'تدرّب بأمان أول',
    'home.feat1_desc': 'تحديات بفلوس وهمية تبني ثقتك بدون أي مخاطرة.',
    'home.feat2_title': 'اعرف شخصيتك المالية',
    'home.feat2_desc': 'اكتشف كيف تصرف فعلاً — وليش.',
    'home.feat3_title': 'الوضع الحقيقي. تطوّر حقيقي.',
    'home.feat3_desc': 'اربط حسابك وحوّل تحليلاتك لإنجازات مالية على أرض الواقع.',
    'home.banks_link': 'ليش البنوك تحب FinQuest ←',
    'home.microcopy': 'الجلوب المالي قاعد يحمّل…',

    // Quiz
    'quiz.label': 'سؤال',
    'quiz.of': 'من',
    'quiz.subtitle': 'خياراتك تبيّن شخصيتك مع الفلوس.',
    'quiz.result_label': 'شخصيتك المالية',
    'quiz.result_cta': 'يلا نتدرّب',
    'quiz.result_trait': 'نوع',
    'quiz.q1': 'لو طاحت لك 500 ريال، وش أول حركة؟',
    'quiz.q1.a': 'أحوّشها كلها',
    'quiz.q1.b': 'أصرف منها شوي',
    'quiz.q1.c': 'أستثمرها',
    'quiz.q1.d': 'أعطيها للأهل',
    'quiz.q2': 'لقيت تخفيض على شي تبيه، وش تسوي؟',
    'quiz.q2.a': 'أشريه على طول',
    'quiz.q2.b': 'أصبر وأفكّر',
    'quiz.q2.c': 'أعدّي وأنساه',
    'quiz.q2.d': 'أقارن الأسعار الأول',
    'quiz.q3': 'ربعك عزموك على عشاء غالي وأنت بآخر الشهر، وش تختار؟',
    'quiz.q3.a': 'أروح، الونّاسة أهم',
    'quiz.q3.b': 'أقترح مكان أرخص',
    'quiz.q3.c': 'أعتذر وأقعد بالبيت',
    'quiz.q3.d': 'أدفع وبعدها أندم',
    'quiz.q4': 'عادةً تتابع مصاريفك؟',
    'quiz.q4.a': 'على طول',
    'quiz.q4.b': 'مرّات',
    'quiz.q4.c': 'نادر',
    'quiz.q4.d': 'أبد',
    'quiz.q5': 'وش أهم هدف مالي عندك؟',
    'quiz.q5.a': 'فلوس للطوارئ',
    'quiz.q5.b': 'سفر',
    'quiz.q5.c': 'جوال / جهاز جديد',
    'quiz.q5.d': 'استثمار',

    // Personalities
    'persona.queen.label': 'ملكة الادخار',
    'persona.queen.trait': 'مدخّرة',
    'persona.queen.desc': 'منضبطة، عندك هدف، وما أحد يلويك. نفسك بعد سنين بتشكرك كل يوم.',
    'persona.emotional.label': 'الصرّافة العاطفية',
    'persona.emotional.trait': 'اجتماعية',
    'persona.emotional.desc': 'تصرفين على المود والجو. تحبّين الناس — بس ما تحبّين ديون البطاقة.',
    'persona.balanced.label': 'ملكة التوازن',
    'persona.balanced.trait': 'استراتيجية',
    'persona.balanced.desc': 'تفكّرين قبل لا تصرفين. تعرفين متى تحوّشين ومتى تستمتعين.',
    'persona.yolo.label': 'ملكة اللحظة',
    'persona.yolo.trait': 'جريئة',
    'persona.yolo.desc': 'تعيشين اليوم بيومه بدون حسبة. كل يوم عندك يوم راتب — يلا نوجّه هالطاقة بذكاء.',

    // Dashboard
    'dashboard.balance': 'الرصيد',
    'dashboard.score': 'النقاط',
    'dashboard.streak': 'الستريك',
    'dashboard.days': 'يوم',
    'dashboard.badges': 'الإنجازات',
    'dashboard.goal_label': 'هدفك الحالي',
    'dashboard.goal_title': 'أحوّش لجوال جديد',
    'dashboard.goal_pct': 'وصلنا 57% 📱',
    'dashboard.cta': 'يلا تحدي اليوم',
    'dashboard.xp_banner': 'حركة صح — نقاط زيادة! 🎯',
    'dashboard.beginner': 'المبتدئ',
    'dashboard.microcopy': 'كل شي تحت السيطرة 🔒',
    'profile.title': 'قراءة سلوكك',
    'profile.sub': 'كيف يشتغل دماغك مع الفلوس فعلاً',
    'profile.impulse': 'احتمال الصرف الفجائي',
    'profile.social': 'تأثير ضغط الربع',
    'profile.goal': 'التزامك بأهدافك',
    'profile.saving': 'انضباط التوفير',
    'profile.trigger': 'أكثر شي يحمّسك تصرف',
    'profile.coach_pulse': 'نبض الكوتش',
    'profile.analyzing': 'قاعد أقرأ نمطك...',

    // Challenge
    'challenge.label': 'تحدي اليوم',
    'challenge.scenario': 'ربعك عزموك على مطعم رهيب، بس أنت محوّش لجوال جديد.',
    'challenge.risk': 'هدف الجوال صار بخطر 📱',
    'challenge.c1': 'رحت وصرفت 180 ريال',
    'challenge.c2': 'اقترحت مكان أرخص',
    'challenge.c3': 'اعتذرت وحوّشت',
    'challenge.c4': 'صرفت من فلوسك المحوّشة',
    'challenge.msg1': 'المحفظة صرخت 😬 — هذي مو حركة',
    'challenge.sub1': 'الشراء الفجائي كاد يطيح فيك.',
    'challenge.msg2': 'توازن ولا أحلى! حميت هدفك وما خسرت الونّاسة 🎉',
    'challenge.sub2': 'تصرّف على لفل عالي.',
    'challenge.msg3': 'الحمدلله إنك فكّرت قبل 👀',
    'challenge.sub3': 'نفسك بعد سنين يدعي لك 😭',
    'challenge.msg4': 'استخدمت فلوسك المحوّشة بذكاء! نضج مالي 🧠',
    'challenge.sub4': 'لحقنا على الخراب المالي 😭',
    'challenge.balance': 'الرصيد',
    'challenge.score_label': 'النقاط',
    'challenge.continue': 'كمّل',
    'challenge.microcopy': 'وضع الانضباط شغّال',

    // Unlock
    'unlock.badge': 'وصلت لفل 3',
    'unlock.title': 'فتحت الوضع الحقيقي',
    'unlock.message': 'أثبتّ إن عندك وعي مالي. جاهز للواقع؟',
    'unlock.trust': 'FinQuest ما يتحكم بفلوسك. بس يقرأ سلوكك ويعطيك نصايح ذكية.',
    'unlock.f1': 'قراءة المصاريف',
    'unlock.f2': 'تنبيهات ذكية',
    'unlock.f3': 'متابعة الأهداف',
    'unlock.f4': 'كوتش مالي بالذكاء الاصطناعي',
    'unlock.f5': 'ملخّص أسبوعي',
    'unlock.f6': 'أمان على مستوى البنوك',
    'unlock.cta': 'يلا نشوف الوضع الحقيقي ←',
    'unlock.skip': 'أكمّل التدريب',

    // Insights
    'insights.this_month': 'هذا الشهر',
    'insights.vs_last': '+12% عن الشهر اللي طاف',
    'insights.total': 'الإجمالي',
    'insights.food': 'أكل',
    'insights.shopping': 'تسوّق',
    'insights.subs': 'اشتراكات',
    'insights.transport': 'مواصلات',
    'insights.other': 'ثانية',
    'insights.goal_label': 'الهدف الحالي',
    'insights.goal_title': 'هدف الجوال',
    'insights.goal_remaining': 'باقي 520 ريال 🎯',
    'insights.nudges_title': 'نصايح الكوتش الذكي',
    'insights.nudge1': 'صرفت 35% زيادة على الأكل هالأسبوع 🍔 — كل شي تمام؟',
    'insights.nudge2': 'وصلت 57% من هدف الجوال! لا تخرّبها بشراية فجائية 💪',
    'insights.nudge3': 'لقينا 3 اشتراكات. تبي تراجعهم؟ 🔍',
    'insights.all_done': 'كل شي تمام! أداؤك نار. 🌟',

    // Banks
    'banks.badge': 'نموذج B2B2C',
    'banks.title': 'ليش البنوك تحب',
    'banks.sub': 'طبقة الوعي المالي لجيل عملاء البنوك الجاي.',
    'banks.age': 'الفئة العمرية',
    'banks.engage': 'التفاعل',
    'banks.improved': 'تحسّنوا',
    'banks.wl': 'جاهز للنسخة الخاصة',
    'banks.wl_placeholder': 'شعار بنكك',
    'banks.cta': 'اطلب عرض تجريبي',
    'banks.disclaimer': 'بدون أي التزام',
    'banks.p1_title': 'يرفع تفاعل الشباب',
    'banks.p1_desc': 'الألعاب تخلّي جيل Z يفتح التطبيق كل يوم، مو بس يوم الراتب.',
    'banks.p2_title': 'يبني عملاء المستقبل',
    'banks.p2_desc': 'احصد العميل من بدري، ابنِ الثقة، وانقله لمنتجات مالية حقيقية.',
    'banks.p3_title': 'يدعم الثقافة المالية',
    'banks.p3_desc': 'يحقّق أهداف المسؤولية الاجتماعية ويقدّم قيمة فعلية للمنتج.',
    'banks.p4_title': 'صورة براند عصرية',
    'banks.p4_desc': 'يطيّر شكل "البنك الممل" بواجهة تحسّها تيك توك.',
    'banks.p5_title': 'بيانات سلوكية',
    'banks.p5_desc': 'افهم نفسية العميل بالصرف قبل لا تفتح له خطوط ائتمان.',

    // Recap
    'recap.label': 'ملخّص أسبوع 12',
    'recap.s1_title': 'أسبوعك بالأرقام',
    'recap.s1_stat1': 'نجّيت من 4 شريات فجائية',
    'recap.s1_stat2': 'ستريك توفير 6 أيام',
    'recap.s1_stat3': 'الإثنين — أكثر يوم منضبط',
    'recap.s1_stat4': 'الخميس — مود صرف واضح 👀',
    'recap.s2_label': 'أكبر بند صرف',
    'recap.s2_title': 'أكل',
    'recap.s2_amount': '780 ريال · 33% من صرفك',
    'recap.s2_change': '↑ 35% أكثر من الأسبوع اللي طاف',
    'recap.s3_label': 'إنجاز الأسبوع',
    'recap.s3_title': 'حوّشت 320 ريال هالأسبوع',
    'recap.s3_quote': '"الحمدلله إنك فكّرت قبل لا تصرف 👀"',
    'recap.s4_label': 'نقاط FinQuest',
    'recap.s4_rank': 'ضمن أعلى 15% من المستخدمين 🌟',
    'recap.s5_title': 'أسبوعك كان نار.',
    'recap.s5_sub': 'حافظ على الستريك وحقّق هدف الجوال الأسبوع الجاي.',
    'recap.share': 'شارك ملخّصك',
    'recap.dashboard': 'ارجع للوحة التدريب',

    // Nav
    'nav.home': 'الرئيسية',
    'nav.training': 'تدريب',
    'nav.quest': 'تحدي',
    'nav.recap': 'ملخّص',
    'nav.insights': 'تحليل',
  }
};

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('fq-lang') as Lang;
    if (saved === 'en' || saved === 'ar') {
      setLangState(saved);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('fq-lang', l);
  };

  const t = (key: string) => {
    return translations[lang][key] ?? key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t, isRTL: lang === 'ar' }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LangContext);
  if (!context) {
    throw new Error('useLang must be used within a LangProvider');
  }
  return context;
}
