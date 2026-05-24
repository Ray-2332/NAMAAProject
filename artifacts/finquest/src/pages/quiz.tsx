import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { Sparkles, Star, Zap, Target, Trophy } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    text: "If you receive 500 SAR, what do you do first?",
    icon: "💰",
    options: [
      { label: "Save it all", emoji: "🏦" },
      { label: "Spend some", emoji: "🛍️" },
      { label: "Invest it", emoji: "📈" },
      { label: "Give to family", emoji: "❤️" },
    ],
  },
  {
    id: 2,
    text: "You see a limited-time sale on something you want. What happens?",
    icon: "🏷️",
    options: [
      { label: "Buy immediately", emoji: "⚡" },
      { label: "Wait and think", emoji: "🤔" },
      { label: "Skip it", emoji: "🚶" },
      { label: "Compare prices", emoji: "🔍" },
    ],
  },
  {
    id: 3,
    text: "Friends invite you to an expensive dinner before end of month. What do you choose?",
    icon: "🍽️",
    options: [
      { label: "Go anyway", emoji: "🎉" },
      { label: "Suggest cheaper place", emoji: "🍕" },
      { label: "Skip and stay in", emoji: "🏠" },
      { label: "Pay and feel guilty", emoji: "😬" },
    ],
  },
  {
    id: 4,
    text: "Do you usually track your spending?",
    icon: "📊",
    options: [
      { label: "Always", emoji: "✅" },
      { label: "Sometimes", emoji: "🔄" },
      { label: "Rarely", emoji: "😅" },
      { label: "Never", emoji: "🙈" },
    ],
  },
  {
    id: 5,
    text: "What financial goal matters most to you?",
    icon: "🎯",
    options: [
      { label: "Emergency fund", emoji: "🛡️" },
      { label: "Travel", emoji: "✈️" },
      { label: "New phone/gadget", emoji: "📱" },
      { label: "Investment", emoji: "💎" },
    ],
  },
];

const PERSONALITIES = [
  {
    key: '👑 Queen of Saving',
    label: 'Queen of Saving',
    emoji: '👑',
    color: 'from-yellow-500 to-amber-400',
    glow: 'shadow-yellow-500/40',
    border: 'border-yellow-500/50',
    desc: 'Disciplined, goal-oriented, and absolutely unshakeable. Your future self will thank you every single day.',
    trait: 'Saver',
    icon: Trophy,
  },
  {
    key: '❤️ Emotional Spender',
    label: 'Emotional Spender',
    emoji: '❤️',
    color: 'from-rose-500 to-pink-400',
    glow: 'shadow-rose-500/40',
    border: 'border-rose-500/50',
    desc: 'Impulsive, socially driven, and full of heart. You live for connections — just maybe not the credit card ones.',
    trait: 'Social',
    icon: Zap,
  },
  {
    key: '⚖️ Balanced Boss',
    label: 'Balanced Boss',
    emoji: '⚖️',
    color: 'from-violet-500 to-purple-400',
    glow: 'shadow-violet-500/40',
    border: 'border-violet-500/50',
    desc: 'Thoughtful, strategic, and cool under pressure. You know when to hold and when to go all in.',
    trait: 'Strategic',
    icon: Star,
  },
  {
    key: '🚀 YOLO Buyer',
    label: 'YOLO Buyer',
    emoji: '🚀',
    color: 'from-cyan-500 to-sky-400',
    glow: 'shadow-cyan-500/40',
    border: 'border-cyan-500/50',
    desc: "Spontaneous, fearless, and you live for now. Every day is payday — let's channel that energy smartly.",
    trait: 'Bold',
    icon: Target,
  },
];

const OPTION_COLORS = [
  { bg: 'bg-violet-500/10 hover:bg-violet-500/20', border: 'border-violet-500/30 hover:border-violet-500/70', text: 'text-violet-200' },
  { bg: 'bg-fuchsia-500/10 hover:bg-fuchsia-500/20', border: 'border-fuchsia-500/30 hover:border-fuchsia-500/70', text: 'text-fuchsia-200' },
  { bg: 'bg-cyan-500/10 hover:bg-cyan-500/20', border: 'border-cyan-500/30 hover:border-cyan-500/70', text: 'text-cyan-200' },
  { bg: 'bg-amber-500/10 hover:bg-amber-500/20', border: 'border-amber-500/30 hover:border-amber-500/70', text: 'text-amber-200' },
];

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute w-64 h-64 rounded-full opacity-10 blur-3xl bg-violet-500"
        style={{ top: '-5%', right: '-10%' }}
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-48 h-48 rounded-full opacity-10 blur-3xl bg-fuchsia-500"
        style={{ bottom: '15%', left: '-5%' }}
        animate={{ y: [0, -25, 0], x: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute w-32 h-32 rounded-full opacity-8 blur-2xl bg-cyan-500"
        style={{ top: '40%', right: '5%' }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
    </div>
  );
}

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const { setPersonality, personality } = useAppStore();
  const [, setLocation] = useLocation();

  const handleSelect = (i: number) => {
    setSelected(i);
    setTimeout(() => {
      const newAnswers = [...answers, i];
      setAnswers(newAnswers);
      setSelected(null);
      if (step < QUESTIONS.length - 1) {
        setStep(s => s + 1);
      } else {
        const picks = PERSONALITIES;
        const result = picks[Math.floor(Math.random() * picks.length)];
        setPersonality(result.key as Parameters<typeof setPersonality>[0]);
        setShowResult(true);
      }
    }, 320);
  };

  const progressPct = ((step + 1) / QUESTIONS.length) * 100;

  const currentPersonality = PERSONALITIES.find(p => p.key === personality) ?? PERSONALITIES[0];

  if (showResult) {
    const PersonIcon = currentPersonality.icon;
    return (
      <div className="relative min-h-[100dvh] flex flex-col items-center justify-center p-6 pb-28 overflow-hidden">
        <FloatingOrbs />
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
            <p className="text-base font-semibold text-white/50 tracking-widest uppercase mb-2">Your Financial Persona</p>
            <div className="flex items-center justify-center gap-2 text-white/40">
              <div className="h-px flex-1 bg-white/10" />
              <Sparkles className="w-4 h-4" />
              <div className="h-px flex-1 bg-white/10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 180, damping: 18 }}
            className={`relative rounded-3xl border-2 ${currentPersonality.border} bg-white/5 backdrop-blur-sm p-8 mb-8 shadow-2xl ${currentPersonality.glow}`}
          >
            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${currentPersonality.color} opacity-5`} />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
              className={`w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${currentPersonality.color} flex items-center justify-center shadow-xl ${currentPersonality.glow}`}
            >
              <PersonIcon className="w-10 h-10 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-5xl mb-3">{currentPersonality.emoji}</div>
              <h1 className={`text-3xl font-black mb-1 bg-gradient-to-r ${currentPersonality.color} bg-clip-text text-transparent`}>
                {currentPersonality.label}
              </h1>
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 bg-gradient-to-r ${currentPersonality.color} text-white/90`}>
                {currentPersonality.trait} Type
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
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
              className="w-full h-14 rounded-2xl text-lg font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 border-0 shadow-xl shadow-violet-500/30"
              onClick={() => setLocation('/dashboard')}
              data-testid="button-start-training"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Training
            </Button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  const currentQ = QUESTIONS[step];

  return (
    <div className="relative min-h-[100dvh] flex flex-col p-5 pt-10 pb-28 overflow-hidden">
      <FloatingOrbs />

      {/* Progress header */}
      <div className="relative z-10 mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-bold text-white/50 tracking-wide">
            QUESTION {step + 1} <span className="text-white/25">/ {QUESTIONS.length}</span>
          </span>
          <span className="text-sm font-black text-white/70">
            {Math.round(progressPct)}%
          </span>
        </div>
        <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <div className="flex gap-1.5 mt-3">
          {QUESTIONS.map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 h-1 rounded-full"
              animate={{
                backgroundColor: i < step ? 'rgb(139 92 246)' : i === step ? 'rgb(217 70 239)' : 'rgba(255,255,255,0.1)'
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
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
            <h2 className="text-[1.55rem] font-black text-white leading-tight tracking-tight mb-2"
              style={{ textShadow: '0 0 30px rgba(139,92,246,0.4)' }}
            >
              {currentQ.text}
            </h2>
            <p className="text-sm font-semibold text-violet-300/70 tracking-wide">
              Your choices shape your financial personality.
            </p>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3 mt-auto">
            {currentQ.options.map((opt, i) => {
              const colors = OPTION_COLORS[i];
              const isSelected = selected === i;
              return (
                <motion.button
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.06, type: 'spring', stiffness: 260, damping: 22 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelect(i)}
                  data-testid={`quiz-option-${i}`}
                  className={`
                    relative w-full flex items-center gap-4 px-5 py-4 rounded-2xl
                    border-2 transition-all duration-200 cursor-pointer text-left
                    ${colors.bg} ${colors.border}
                    ${isSelected ? 'scale-97 brightness-110' : ''}
                  `}
                >
                  {isSelected && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-white/10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                  <span className="text-2xl flex-shrink-0 relative z-10">{opt.emoji}</span>
                  <span className={`text-base font-bold relative z-10 ${colors.text}`}>
                    {opt.label}
                  </span>
                  {isSelected && (
                    <motion.div
                      className="ml-auto relative z-10"
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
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
