// Onboarding question bank + journey classification.
// Each option is tagged with the journey it signals; the journey with the
// most votes across all 8 answers wins (ties broken by earliest journey in
// JOURNEY_ORDER). Classification result is persisted server-side via
// PUT /progress/journey — this module only decides which one to send.

import type { Journey } from '@workspace/api-client-react';

interface Bi { en: string; ar: string; }

export interface OnboardingOption {
  emoji: string;
  text: Bi;
  journey: Journey;
}

export interface OnboardingQuestion {
  id: number;
  icon: string;
  text: Bi;
  options: OnboardingOption[];
}

export const JOURNEY_ORDER: Journey[] = [
  'savings',
  'spending_control',
  'budget_management',
  'financial_awareness',
  'goal_achievement',
  'beginner_investor',
];

export const JOURNEY_META: Record<Journey, { emoji: string; label: Bi; color: string }> = {
  savings: { emoji: '🌱', label: { en: 'Savings', ar: 'مسار الادخار' }, color: 'from-teal-400 to-teal-500' },
  spending_control: { emoji: '💳', label: { en: 'Spending Control', ar: 'مسار التحكم بالإنفاق' }, color: 'from-[#F8C6C4] to-[#F7B1A3]' },
  budget_management: { emoji: '📊', label: { en: 'Budget Management', ar: 'مسار إدارة الميزانية' }, color: 'from-[#69C6F2] to-[#69C6F2]/80' },
  financial_awareness: { emoji: '📚', label: { en: 'Financial Awareness', ar: 'مسار الوعي المالي' }, color: 'from-[#A88BE8] to-[#7C5CD6]' },
  goal_achievement: { emoji: '🎯', label: { en: 'Goal Achievement', ar: 'مسار تحقيق الأهداف' }, color: 'from-amber-400 to-amber-500' },
  beginner_investor: { emoji: '📈', label: { en: 'Beginner Investor', ar: 'مسار المستثمر المبتدئ' }, color: 'from-indigo-400 to-[#9878E0]' },
};

export const ONBOARDING_QUESTIONS: OnboardingQuestion[] = [
  {
    id: 1,
    icon: '🎯',
    text: { en: 'What financial goal do you want most?', ar: 'ما أكثر هدف مالي ترغب في تحقيقه؟' },
    options: [
      { emoji: '🛟', text: { en: 'Build an emergency fund', ar: 'بناء صندوق طوارئ' }, journey: 'savings' },
      { emoji: '🚗', text: { en: 'Buy a car', ar: 'شراء سيارة' }, journey: 'goal_achievement' },
      { emoji: '💼', text: { en: 'Start investing', ar: 'الاستثمار' }, journey: 'beginner_investor' },
      { emoji: '🏠', text: { en: 'Buy a home', ar: 'شراء منزل' }, journey: 'goal_achievement' },
      { emoji: '📉', text: { en: 'Pay off debt', ar: 'سداد الديون' }, journey: 'budget_management' },
    ],
  },
  {
    id: 2,
    icon: '⚡',
    text: { en: "What's your biggest financial challenge?", ar: 'ما أكبر تحدٍ تواجهه مالياً؟' },
    options: [
      { emoji: '🎲', text: { en: 'Random spending', ar: 'الإنفاق العشوائي' }, journey: 'spending_control' },
      { emoji: '🐷', text: { en: 'Hard to save', ar: 'صعوبة الادخار' }, journey: 'savings' },
      { emoji: '📑', text: { en: 'Too many commitments', ar: 'كثرة الالتزامات' }, journey: 'budget_management' },
      { emoji: '🗺️', text: { en: 'Weak planning', ar: 'ضعف التخطيط' }, journey: 'financial_awareness' },
      { emoji: '🛍️', text: { en: 'Impulse buying', ar: 'الشراء الاندفاعي' }, journey: 'spending_control' },
    ],
  },
  {
    id: 3,
    icon: '💰',
    text: { en: 'When you get paid, what do you do first?', ar: 'عندما تستلم دخلك، ماذا تفعل أولاً؟' },
    options: [
      { emoji: '💾', text: { en: 'Save first', ar: 'أدخر' }, journey: 'savings' },
      { emoji: '✅', text: { en: 'Pay off commitments', ar: 'أسدد الالتزامات' }, journey: 'budget_management' },
      { emoji: '🧾', text: { en: 'Spend as needed', ar: 'أصرف حسب الحاجة' }, journey: 'financial_awareness' },
      { emoji: '🛒', text: { en: 'Spend right away', ar: 'أصرف مباشرة' }, journey: 'spending_control' },
    ],
  },
  {
    id: 4,
    icon: '🤔',
    text: { en: 'Do you think twice before non-essential purchases?', ar: 'هل تفكر مرتين قبل الشراء غير الضروري؟' },
    options: [
      { emoji: '✅', text: { en: 'Always', ar: 'دائماً' }, journey: 'financial_awareness' },
      { emoji: '🔄', text: { en: 'Sometimes', ar: 'أحياناً' }, journey: 'spending_control' },
      { emoji: '😅', text: { en: 'Rarely', ar: 'نادراً' }, journey: 'spending_control' },
      { emoji: '🙈', text: { en: 'Never thought about it', ar: 'ما فكرت فيها من قبل' }, journey: 'financial_awareness' },
    ],
  },
  {
    id: 5,
    icon: '😔',
    text: { en: 'Do you regret purchases afterward?', ar: 'هل تندم على مشترياتك بعد فترة؟' },
    options: [
      { emoji: '😭', text: { en: 'Often', ar: 'كثيراً' }, journey: 'spending_control' },
      { emoji: '🙂', text: { en: 'Sometimes', ar: 'أحياناً' }, journey: 'budget_management' },
      { emoji: '😌', text: { en: 'Rarely', ar: 'نادراً' }, journey: 'goal_achievement' },
      { emoji: '🚫', text: { en: 'Never', ar: 'أبداً' }, journey: 'savings' },
    ],
  },
  {
    id: 6,
    icon: '🛍️',
    text: { en: 'Where does most of your spending go?', ar: 'أين يذهب أغلب إنفاقك؟' },
    options: [
      { emoji: '🍔', text: { en: 'Food & delivery', ar: 'الأكل والتوصيل' }, journey: 'spending_control' },
      { emoji: '🛒', text: { en: 'Shopping', ar: 'التسوّق' }, journey: 'budget_management' },
      { emoji: '🎬', text: { en: 'Subscriptions & entertainment', ar: 'الاشتراكات والترفيه' }, journey: 'budget_management' },
      { emoji: '🚕', text: { en: 'Transport', ar: 'المواصلات' }, journey: 'financial_awareness' },
    ],
  },
  {
    id: 7,
    icon: '📒',
    text: { en: 'How do you track your expenses?', ar: 'كيف تتابع مصاريفك؟' },
    options: [
      { emoji: '📱', text: { en: 'An app or spreadsheet', ar: 'تطبيق أو ملف' }, journey: 'financial_awareness' },
      { emoji: '🧠', text: { en: 'From memory', ar: 'من ذاكرتي' }, journey: 'budget_management' },
      { emoji: '🏦', text: { en: 'Bank notifications only', ar: 'إشعارات البنك بس' }, journey: 'spending_control' },
      { emoji: '🤷', text: { en: "I don't track", ar: 'ما أتابعها' }, journey: 'financial_awareness' },
    ],
  },
  {
    id: 8,
    icon: '🔥',
    text: { en: "What's your motivation to improve?", ar: 'ما دافعك لتحسين وضعك المالي؟' },
    options: [
      { emoji: '🎯', text: { en: 'Reach a specific goal', ar: 'الوصول لهدف محدد' }, journey: 'goal_achievement' },
      { emoji: '🛡️', text: { en: 'Financial security', ar: 'الأمان المالي' }, journey: 'savings' },
      { emoji: '📈', text: { en: 'Grow my money', ar: 'تنمية أموالي' }, journey: 'beginner_investor' },
      { emoji: '🧘', text: { en: 'Peace of mind', ar: 'راحة البال' }, journey: 'financial_awareness' },
    ],
  },
];

export function classifyJourney(picks: Journey[]): Journey {
  const tally = new Map<Journey, number>();
  for (const j of picks) tally.set(j, (tally.get(j) ?? 0) + 1);

  let best: Journey = JOURNEY_ORDER[0]!;
  let bestCount = -1;
  for (const journey of JOURNEY_ORDER) {
    const count = tally.get(journey) ?? 0;
    if (count > bestCount) {
      bestCount = count;
      best = journey;
    }
  }
  return best;
}
