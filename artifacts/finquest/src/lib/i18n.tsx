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
    'home.hook1': 'جيل كامل يتخذ قرارات مالية يومياً.',
    'home.line1': 'المشكلة مو بالفلوس...',
    'home.line2': 'المشكلة بعاداتنا معها.',
    'home.sub': 'مدرّب مالي تفاعلي يحوّل عادات الصرف لقرارات أذكى.',
    'home.cta': 'ابدأ الرحلة',
    'home.feat1_title': 'تدريب آمن أولاً',
    'home.feat1_desc': 'تحديات بفلوس افتراضية تبني ثقتك بدون مخاطرة.',
    'home.feat2_title': 'اكتشف شخصيتك المالية',
    'home.feat2_desc': 'تعرّف كيف تصرف فعلاً — وليش.',
    'home.feat3_title': 'الوضع الحقيقي. نمو حقيقي.',
    'home.feat3_desc': 'وصّل حسابك وحوّل الرؤى لانتصارات مالية فعلية.',
    'home.banks_link': 'ليش البنوك تحب FinQuest ←',
    'home.microcopy': 'التحوّل المالي يحمّل…',

    // Quiz
    'quiz.label': 'سؤال',
    'quiz.of': 'من',
    'quiz.subtitle': 'اختياراتك تكشف شخصيتك المالية.',
    'quiz.result_label': 'شخصيتك المالية',
    'quiz.result_cta': 'ابدأ التدريب',
    'quiz.result_trait': 'نوع',
    'quiz.q1': 'لو وصلك 500 ريال وش أول شيء تسويه؟',
    'quiz.q1.a': 'أدخّره كله',
    'quiz.q1.b': 'أصرف شوي',
    'quiz.q1.c': 'أستثمره',
    'quiz.q1.d': 'أعطيه للعايلة',
    'quiz.q2': 'شفت تخفيضات على شي تبيه وش تسوي؟',
    'quiz.q2.a': 'أشتريه فوراً',
    'quiz.q2.b': 'أنتظر وأفكّر',
    'quiz.q2.c': 'أتجاهله',
    'quiz.q2.d': 'أقارن الأسعار',
    'quiz.q3': 'أصحابك عزموك لعشاء غالي آخر الشهر وش تختار؟',
    'quiz.q3.a': 'أروح، أهم شي الونّاسة',
    'quiz.q3.b': 'أقترح مكان أرخص',
    'quiz.q3.c': 'أقول لا وأقعد بالبيت',
    'quiz.q3.d': 'أدفع وأندم بعدها',
    'quiz.q4': 'عادةً تتابع مصاريفك؟',
    'quiz.q4.a': 'دايماً',
    'quiz.q4.b': 'أحياناً',
    'quiz.q4.c': 'نادراً',
    'quiz.q4.d': 'أبداً',
    'quiz.q5': 'وش أهم هدف مالي بالنسبة لك؟',
    'quiz.q5.a': 'صندوق طوارئ',
    'quiz.q5.b': 'سفر',
    'quiz.q5.c': 'جوال / جهاز جديد',
    'quiz.q5.d': 'استثمار',

    // Personalities
    'persona.queen.label': 'ملكة الادخار',
    'persona.queen.trait': 'مدخّرة',
    'persona.queen.desc': 'منضبطة، هادفة، وما تنكسر. مستقبلك يشكرك كل يوم.',
    'persona.emotional.label': 'الصرّافة العاطفية',
    'persona.emotional.trait': 'اجتماعية',
    'persona.emotional.desc': 'تنصرف بالمشاعر والجو. تحبّين الناس — بس مب ديون البطاقة.',
    'persona.balanced.label': 'ملكة التوازن',
    'persona.balanced.trait': 'استراتيجية',
    'persona.balanced.desc': 'تفكّرين قبل تصرفين. تعرفين متى تدخّرين ومتى تستمتعين.',
    'persona.yolo.label': 'ملكة اللحظة',
    'persona.yolo.trait': 'جريئة',
    'persona.yolo.desc': 'تعيشين اللحظة بلا حسابات. كل يوم هو يوم راتب — نحوّل هذه الطاقة بذكاء.',

    // Dashboard
    'dashboard.balance': 'الرصيد',
    'dashboard.score': 'النقاط',
    'dashboard.streak': 'السلسلة',
    'dashboard.days': 'يوم',
    'dashboard.badges': 'الإنجازات',
    'dashboard.goal_label': 'هدفك الحالي',
    'dashboard.goal_title': 'ادخّر لجوال جديد',
    'dashboard.goal_pct': '57% وصلنا 📱',
    'dashboard.cta': 'ابدأ تحدي اليوم',
    'dashboard.xp_banner': 'قرار ذكي — نقاط إضافية! 🎯',
    'dashboard.beginner': 'المبتدئ',
    'dashboard.microcopy': 'الوضع تحت السيطرة 🔒',
    'profile.title': 'تحليلك السلوكي',
    'profile.sub': 'كيف يشتغل عقلك مع الفلوس فعلاً',
    'profile.impulse': 'خطر الصرف الاندفاعي',
    'profile.social': 'تأثير الضغط الاجتماعي',
    'profile.goal': 'الالتزام بالأهداف',
    'profile.saving': 'انضباط الادخار',
    'profile.trigger': 'أكبر محفّز للصرف',
    'profile.coach_pulse': 'نبض المدرّب',
    'profile.analyzing': 'أحلّل أنماطك...',

    // Challenge
    'challenge.label': 'تحدي اليوم',
    'challenge.scenario': 'صاحباتك دعوك لمطعم رهيب، بس أنتِ توفّرين لجوال جديد.',
    'challenge.risk': 'هدف الجوال في خطر 📱',
    'challenge.c1': 'رحت وصرفت 180 ريال',
    'challenge.c2': 'قترحت مكان أرخص',
    'challenge.c3': 'قلت لا وادخّرت',
    'challenge.c4': 'صرفت من مدخراتك',
    'challenge.msg1': 'محفظتك صرخت 😬 — ما كانت فكرة حلوة',
    'challenge.sub1': 'الشراء العشوائي كاد يصيبك.',
    'challenge.msg2': 'توازن ممتاز! حافظتِ على هدفك بدون ما تخسري الجو 🎉',
    'challenge.sub2': 'تصرف فاينانشل وايفز.',
    'challenge.msg3': 'الحمدلله انك فكّرتِ 👀',
    'challenge.sub3': 'مستقبلك يشكرك 😭',
    'challenge.msg4': 'استخدام ذكي للمدخرات! ناضجة مالياً 🧠',
    'challenge.sub4': 'كنسلنا عملية التخريب المالي بنجاح 😭',
    'challenge.balance': 'الرصيد',
    'challenge.score_label': 'النقاط',
    'challenge.continue': 'استمرار',
    'challenge.microcopy': 'تفعّل وضع الانضباط',

    // Unlock
    'unlock.badge': 'وصلت المستوى 3',
    'unlock.title': 'الوضع الحقيقي انفتح',
    'unlock.message': 'ثبتّتِ وعيك المالي. جاهزة للعالم الحقيقي؟',
    'unlock.trust': 'FinQuest لا يتحكم بأموالك. يحلّل فقط سلوكك ويعطيك نصائح ذكية.',
    'unlock.f1': 'تحليل الإنفاق',
    'unlock.f2': 'تنبيهات ذكية',
    'unlock.f3': 'متابعة الأهداف',
    'unlock.f4': 'مدرّب مالي بالذكاء الاصطناعي',
    'unlock.f5': 'ملخص أسبوعي',
    'unlock.f6': 'أمان بمستوى البنوك',
    'unlock.cta': 'استكشفي الوضع الحقيقي ←',
    'unlock.skip': 'استمرار التدريب',

    // Insights
    'insights.this_month': 'هذا الشهر',
    'insights.vs_last': '+12% عن الشهر الماضي',
    'insights.total': 'الإجمالي',
    'insights.food': 'أكل',
    'insights.shopping': 'تسوّق',
    'insights.subs': 'اشتراكات',
    'insights.transport': 'تنقل',
    'insights.other': 'أخرى',
    'insights.goal_label': 'الهدف الحالي',
    'insights.goal_title': 'هدف الجوال',
    'insights.goal_remaining': 'باقي 520 ريال 🎯',
    'insights.nudges_title': 'نصائح المدرّب الذكي',
    'insights.nudge1': 'صرفتِ 35% أكثر على الأكل هذا الأسبوع 🍔 — كل شي تمام؟',
    'insights.nudge2': 'وصلتِ 57% من هدف الجوال! ما تخرّبينها بشراء عشوائي 💪',
    'insights.nudge3': '3 اشتراكات اكتُشفت. تبين تراجعينهم؟ 🔍',
    'insights.all_done': 'كل شي تمام! أداؤك رهيب. 🌟',

    // Banks
    'banks.badge': 'نموذج B2B2C',
    'banks.title': 'ليش البنوك تحب',
    'banks.sub': 'طبقة التوعية المالية للجيل القادم من عملاء البنوك.',
    'banks.age': 'الفئة العمرية',
    'banks.engage': 'التفاعل',
    'banks.improved': 'تحسّنوا',
    'banks.wl': 'جاهز للطرح الخاص',
    'banks.wl_placeholder': 'شعار بنكك',
    'banks.cta': 'طلب عرض تجريبي',
    'banks.disclaimer': 'بدون أي التزام',
    'banks.p1_title': 'يرفع تفاعل الشباب',
    'banks.p1_desc': 'التلعيب يخلّي جيل Z يفتح التطبيق يومياً، مب بس يوم الراتب.',
    'banks.p2_title': 'يبني عملاء المستقبل',
    'banks.p2_desc': 'اصطد العميل مبكراً، ابنِ الثقة، وانقله لمنتجات مالية حقيقية.',
    'banks.p3_title': 'يدعم التثقيف المالي',
    'banks.p3_desc': 'يحقق أهداف المسؤولية الاجتماعية مع قيمة حقيقية للمنتج.',
    'banks.p4_title': 'صورة براند عصرية',
    'banks.p4_desc': 'يتخلّص من صورة "البنك الممل" بواجهة تحسّ أنها TikTok.',
    'banks.p5_title': 'بيانات سلوكية',
    'banks.p5_desc': 'افهم نفسية الإنفاق قبل ما تمدّ خطوط الائتمان.',

    // Recap
    'recap.label': 'ملخص الأسبوع 12',
    'recap.s1_title': 'أسبوعك بالأرقام',
    'recap.s1_stat1': 'نجوتِ من 4 عمليات شراء عشوائية',
    'recap.s1_stat2': 'سلسلة ادخار 6 أيام',
    'recap.s1_stat3': 'الاثنين — أكثر يوم انضباطاً',
    'recap.s1_stat4': 'الخميس — بمود صرف واضح 👀',
    'recap.s2_label': 'أكبر فئة إنفاق',
    'recap.s2_title': 'أكل',
    'recap.s2_amount': '780 ريال · 33% من إنفاقك',
    'recap.s2_change': '↑ 35% أكثر من الأسبوع الماضي',
    'recap.s3_label': 'إنجاز الأسبوع',
    'recap.s3_title': 'وفّرتِ 320 ريال هذا الأسبوع',
    'recap.s3_quote': '"الحمدلله انك فكّرتِ قبل تصرفين 👀"',
    'recap.s4_label': 'نقاط FinQuest',
    'recap.s4_rank': 'أفضل 15% من المستخدمين 🌟',
    'recap.s5_title': 'أسبوعك كان ناراً.',
    'recap.s5_sub': 'حافظي على السلسلة وحقّقي هدف الجوال الأسبوع القادم.',
    'recap.share': 'شاركي ملخصك',
    'recap.dashboard': 'الرجوع للوحة التدريب',

    // Nav
    'nav.home': 'الرئيسية',
    'nav.training': 'تدريب',
    'nav.quest': 'تحدي',
    'nav.recap': 'ملخص',
    'nav.insights': 'رؤى',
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
