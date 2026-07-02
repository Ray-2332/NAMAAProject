import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/app-context';
import { Sparkles, Star, Zap, Target, Trophy } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';

const getQuestions = (t: (key: string) => string) => [
  {
    id: 1,
    text: t('quiz.q1'),
    icon: "💰",
    options: [
      { label: t('quiz.q1.a'), emoji: "🏦" },
      { label: t('quiz.q1.b'), emoji: "🛍️" },
      { label: t('quiz.q1.c'), emoji: "📈" },
      { label: t('quiz.q1.d'), emoji: "❤️" },
    ],
  },
  {
    id: 2,
    text: t('quiz.q2'),
    icon: "🏷️",
    options: [
      { label: t('quiz.q2.a'), emoji: "⚡" },
      { label: t('quiz.q2.b'), emoji: "🤔" },
      { label: t('quiz.q2.c'), emoji: "🚶" },
      { label: t('quiz.q2.d'), emoji: "🔍" },
    ],
  },
  {
    id: 3,
    text: t('quiz.q3'),
    icon: "🍽️",
    options: [
      { label: t('quiz.q3.a'), emoji: "🎉" },
      { label: t('quiz.q3.b'), emoji: "🍕" },
      { label: t('quiz.q3.c'), emoji: "🏠" },
      { label: t('quiz.q3.d'), emoji: "😬" },
    ],
  },
  {
    id: 4,
    text: t('quiz.q4'),
    icon: "📊",
    options: [
      { label: t('quiz.q4.a'), emoji: "✅" },
      { label: t('quiz.q4.b'), emoji: "🔄" },
      { label: t('quiz.q4.c'), emoji: "😅" },
      { label: t('quiz.q4.d'), emoji: "🙈" },
    ],
  },
  {
    id: 5,
    text: t('quiz.q5'),
    icon: "🎯",
    options: [
      { label: t('quiz.q5.a'), emoji: "🛡️" },
      { label: t('quiz.q5.b'), emoji: "✈️" },
      { label: t('quiz.q5.c'), emoji: "📱" },
      { label: t('quiz.q5.d'), emoji: "💎" },
    ],
  },
];

const getPersonalities = (t: (key: string) => string) => [
  {
    key: '👑 Queen of Saving',
    label: t('persona.queen.label'),
    emoji: '👑',
    color: 'from-amber-400 to-amber-500',
    glow: 'shadow-amber-500/40',
    border: 'border-amber-500/50',
    desc: t('persona.queen.desc'),
    trait: t('persona.queen.trait'),
    icon: Trophy,
  },
  {
    key: '❤️ Emotional Spender',
    label: t('persona.emotional.label'),
    emoji: '❤️',
    color: 'from-[#F8C6C4] to-[#F7B1A3]',
    glow: 'shadow-[#F8C6C4]/40',
    border: 'border-[#F8C6C4]/50',
    desc: t('persona.emotional.desc'),
    trait: t('persona.emotional.trait'),
    icon: Zap,
  },
  {
    key: '⚖️ Balanced Boss',
    label: t('persona.balanced.label'),
    emoji: '⚖️',
    color: 'from-[#A88BE8] to-[#69C6F2]',
    glow: 'shadow-[#A88BE8]/40',
    border: 'border-[#A88BE8]/50',
    desc: t('persona.balanced.desc'),
    trait: t('persona.balanced.trait'),
    icon: Star,
  },
  {
    key: '🚀 YOLO Buyer',
    label: t('persona.yolo.label'),
    emoji: '🚀',
    color: 'from-teal-400 to-teal-500',
    glow: 'shadow-teal-500/40',
    border: 'border-teal-500/50',
    desc: t('persona.yolo.desc'),
    trait: t('persona.yolo.trait'),
    icon: Target,
  },
];

const OPTION_STYLE = 'glass-card hover:bg-[#F7F9FC] text-[#071E2F]';

export default function Quiz() {
  const { t } = useLang();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const { setPersonality, personality } = useAppStore();
  const [, setLocation] = useLocation();

  const questions = getQuestions(t);
  const personalities = getPersonalities(t);

  const handleSelect = (i: number) => {
    setSelected(i);
    setTimeout(() => {
      const newAnswers = [...answers, i];
      setAnswers(newAnswers);
      setSelected(null);
      if (step < questions.length - 1) {
        setStep(s => s + 1);
      } else {
        const picks = personalities;
        const result = picks[Math.floor(Math.random() * picks.length)];
        setPersonality(result.key as Parameters<typeof setPersonality>[0]);
        setShowResult(true);
      }
    }, 320);
  };

  const progressPct = ((step + 1) / questions.length) * 100;

  const currentPersonality = personalities.find(p => p.key === personality) ?? personalities[0];

  if (showResult) {
    const PersonIcon = currentPersonality.icon;
    return (
      <div className="relative min-h-[100dvh] bg-[#F7F9FC] text-[#071E2F] flex flex-col items-center justify-center p-6 pb-28 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative z-10 w-full max-w-sm text-center"
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <p className="text-base font-semibold text-[#071E2F]/50 tracking-widest uppercase mb-2">{t('quiz.result_label')}</p>
            <div className="flex items-center justify-center gap-2 text-[#071E2F]/20">
              <div className="h-px flex-1 bg-[#071E2F]/10" />
              <Sparkles className="w-4 h-4 text-[#A88BE8]" />
              <div className="h-px flex-1 bg-[#071E2F]/10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 180, damping: 18 }}
            className="relative rounded-3xl glass-card-strong p-7 mb-8 bg-white shadow-xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
              className={`w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${currentPersonality.color} flex items-center justify-center shadow-md`}
            >
              <PersonIcon className="w-8 h-8 text-white" strokeWidth={2.25} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-4xl mb-3">{currentPersonality.emoji}</div>
              <h1 className="text-2xl font-bold mb-2 text-[#071E2F] tracking-tight">
                {currentPersonality.label}
              </h1>
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold mb-4 bg-gradient-ai text-white uppercase tracking-wider">
                {currentPersonality.trait} · {t('quiz.result_trait')}
              </div>
              <p className="text-[#071E2F]/70 text-[14px] leading-relaxed font-medium">
                {currentPersonality.desc}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            <Button
              size="lg"
              className="w-full h-14 rounded-2xl text-base font-bold bg-gradient-primary hover:opacity-90 text-white border-0 cta-glow active:scale-[0.98] transition-all shadow-md"
              onClick={() => setLocation('/dashboard')}
              data-testid="button-start-training"
            >
              <Sparkles className="w-4 h-4 me-2" />
              {t('quiz.result_cta')}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[step];

  return (
    <div className="relative min-h-[100dvh] bg-[#F7F9FC] text-[#071E2F] flex flex-col p-5 pt-10 pb-28 overflow-hidden">
      {/* Progress header */}
      <div className="relative z-10 mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[11px] font-semibold text-[#071E2F]/60 uppercase tracking-[0.2em]">
            {t('quiz.label')} {step + 1} <span className="text-[#071E2F]/40">{t('quiz.of')} {questions.length}</span>
          </span>
          <span className="text-xs font-bold text-[#A88BE8] tabular-nums">
            {Math.round(progressPct)}%
          </span>
        </div>
        <div className="relative h-1 bg-[#071E2F]/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 start-0 rounded-full bg-gradient-ai"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -60, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="relative z-10 flex flex-col flex-1"
        >
          {/* Question */}
          <div className="mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.05 }}
              className="text-4xl mb-4"
            >
              {currentQ.icon}
            </motion.div>
            <h2 className="text-2xl font-bold text-[#071E2F] leading-tight tracking-tight mb-2">
              {currentQ.text}
            </h2>
            <p className="text-sm font-medium text-[#071E2F]/60 tracking-wide">
              {t('quiz.subtitle')}
            </p>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-2.5 mt-auto">
            {currentQ.options.map((opt, i) => {
              const isSelected = selected === i;
              return (
                <motion.button
                  key={i}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.06 + i * 0.05, type: 'spring', stiffness: 260, damping: 22 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSelect(i)}
                  data-testid={`quiz-option-${i}`}
                  className={`
                    relative w-full flex items-center gap-3.5 px-4 py-4 rounded-2xl
                    transition-all duration-200 cursor-pointer text-start
                    ${OPTION_STYLE}
                    ${isSelected ? 'ring-2 ring-[#A88BE8]/60 bg-white shadow-md' : ''}
                  `}
                >
                  <span className="text-2xl flex-shrink-0 w-10 h-10 rounded-xl bg-[#071E2F]/5 border border-[#071E2F]/5 flex items-center justify-center">{opt.emoji}</span>
                  <span className="text-[15px] font-semibold flex-1 leading-snug">
                    {opt.label}
                  </span>
                  {isSelected && (
                    <motion.div
                      className="ms-auto"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <div className="w-5 h-5 rounded-full bg-[#A88BE8] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      </div>
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
