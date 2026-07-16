import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { ONBOARDING_QUESTIONS, JOURNEY_META, classifyJourney } from '@/lib/onboarding';
import type { Journey } from '@workspace/api-client-react';

const PENDING_JOURNEY_KEY = 'namaa-pending-journey';

export default function Onboarding() {
  const { lang, isRTL } = useLang();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [picks, setPicks] = useState<Journey[]>([]);
  const [journey, setJourneyResult] = useState<Journey | null>(null);
  const [, setLocation] = useLocation();

  const questions = ONBOARDING_QUESTIONS;

  const handleSelect = (optionIndex: number, optionJourney: Journey) => {
    // Guards a real race, not just a test artifact: without this, a fast
    // double-tap during the 280ms transition queues a second handleSelect
    // call, pushing an extra pick and advancing step past the last question
    // (questions[step] then reads undefined and crashes the render).
    if (selected !== null) return;
    setSelected(optionIndex);
    setTimeout(() => {
      const newPicks = [...picks, optionJourney];
      setPicks(newPicks);
      setSelected(null);
      if (step < questions.length - 1) {
        setStep((s) => s + 1);
      } else {
        setJourneyResult(classifyJourney(newPicks));
      }
    }, 280);
  };

  const progressPct = ((step + 1) / questions.length) * 100;

  if (journey) {
    const meta = JOURNEY_META[journey];
    return (
      <div className="relative min-h-[100dvh] bg-[#F7F9FC] text-[#071E2F] flex flex-col items-center justify-center p-6 pb-28 overflow-hidden">
        {/* Confetti */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: '-10%', x: `${(i * 5.5) % 100}%`, opacity: 1, rotate: 0 }}
              animate={{ y: '110%', opacity: [1, 1, 0], rotate: 360 }}
              transition={{ duration: 2.2, delay: (i % 8) * 0.12, ease: 'easeIn' }}
              className="absolute w-2 h-2 rounded-sm"
              style={{ backgroundColor: ['#F29A87', '#F0A9B4', '#9878E0', '#FFD98A', '#69C6F2'][i % 5] }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative z-10 w-full max-w-sm text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 260 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg"
          >
            <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={2.25} />
          </motion.div>

          <motion.h1
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-black mb-2"
          >
            {lang === 'ar' ? 'تم تحديد مسارك!' : 'Your journey is set!'}
          </motion.h1>
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-[#071E2F]/60 mb-8 max-w-xs mx-auto leading-relaxed"
          >
            {lang === 'ar'
              ? 'جاهز تبدأ رحلتك نحو عادات مالية أفضل ومستقبل مستقر.'
              : "Ready to start your journey toward better financial habits and a stable future."}
          </motion.p>

          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 180 }}
            className="glass-card-strong rounded-3xl p-6 mb-8 bg-white"
          >
            <p className="text-[11px] font-bold text-[#071E2F]/50 uppercase tracking-[0.15em] mb-3">
              {lang === 'ar' ? 'مسارك هو' : 'Your journey is'}
            </p>
            <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${meta.color} flex items-center justify-center text-3xl shadow-md`}>
              {meta.emoji}
            </div>
            <h2 className="text-lg font-black">{meta.label[lang]}</h2>
          </motion.div>

          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.65 }}>
            <Button
              size="lg"
              data-testid="button-start-journey-cta"
              className="w-full h-14 rounded-2xl text-base font-bold bg-gradient-primary hover:opacity-90 text-white border-0 cta-glow active:scale-[0.98] transition-all shadow-md"
              onClick={() => {
                try {
                  localStorage.setItem(PENDING_JOURNEY_KEY, journey);
                } catch {
                  /* ignore */
                }
                setLocation('/signup');
              }}
            >
              <Sparkles className="w-4 h-4 me-2" />
              {lang === 'ar' ? 'لنبدأ الرحلة' : "Let's begin"}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[step]!;

  return (
    <div className="relative min-h-[100dvh] bg-[#F7F9FC] text-[#071E2F] flex flex-col p-5 pt-10 pb-28 overflow-hidden">
      <div className="relative z-10 mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[11px] font-semibold text-[#071E2F]/60 uppercase tracking-[0.2em]">
            {step + 1} {lang === 'ar' ? 'من' : 'of'} {questions.length}
          </span>
          <span className="text-xs font-bold text-[#A88BE8] tabular-nums">{Math.round(progressPct)}%</span>
        </div>
        <div className="relative h-1.5 bg-[#071E2F]/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 start-0 rounded-full bg-gradient-primary"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ x: isRTL ? -60 : 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: isRTL ? 60 : -60, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="relative z-10 flex flex-col flex-1"
        >
          <div className="mb-8">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.05 }} className="text-4xl mb-4">
              {currentQ.icon}
            </motion.div>
            <h2 className="text-2xl font-bold leading-tight tracking-tight">{currentQ.text[lang]}</h2>
          </div>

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
                  onClick={() => handleSelect(i, opt.journey)}
                  data-testid={`onboarding-option-${i}`}
                  className={`relative w-full flex items-center gap-3.5 px-4 py-4 rounded-2xl transition-all duration-200 cursor-pointer text-start glass-card hover:bg-[#F7F9FC] ${
                    isSelected ? 'ring-2 ring-[#A88BE8]/60 bg-white shadow-md' : ''
                  }`}
                >
                  <span className="text-2xl shrink-0 w-10 h-10 rounded-xl bg-[#071E2F]/5 border border-[#071E2F]/5 flex items-center justify-center">
                    {opt.emoji}
                  </span>
                  <span className="text-[15px] font-semibold flex-1 leading-snug">{opt.text[lang]}</span>
                  {isSelected && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="ms-auto">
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

export { PENDING_JOURNEY_KEY };
