import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { useAppStore } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Coins, TrendingUp, ArrowRight, Brain } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { getNextScenario, getCoachReaction, type Choice, type Scenario, type CoachReaction } from '@/lib/coach';

export default function Challenge() {
  const { t, lang } = useLang();
  const { virtualBalance, setVirtualBalance, score, setScore, setLastDecisionScore, setXpGained, decisionHistory, addDecision, profile } = useAppStore();
  const [, setLocation] = useLocation();

  const [nonce, setNonce] = useState(0);
  const scenario: Scenario = useMemo(
    () => getNextScenario(decisionHistory, profile),
    // Re-pick only when nonce changes (user requests another quest). Frozen during a choice.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [nonce],
  );

  const [selected, setSelected] = useState<Choice | null>(null);
  const [reaction, setReaction] = useState<CoachReaction | null>(null);

  const nextQuest = () => {
    setSelected(null);
    setReaction(null);
    setNonce(n => n + 1);
  };

  const handleSelect = (choice: Choice) => {
    setSelected(choice);
    setVirtualBalance(prev => prev + choice.balanceDiff);
    setScore(prev => prev + choice.scoreDiff);
    setLastDecisionScore(choice.scoreDiff);
    setXpGained(Math.max(0, choice.scoreDiff));

    const reactionData = getCoachReaction(choice, scenario, decisionHistory, profile, lang);
    setReaction(reactionData);

    addDecision({
      scenarioId: scenario.id,
      choiceId: choice.id,
      tags: choice.tags,
      balanceDiff: choice.balanceDiff,
      scoreDiff: choice.scoreDiff,
      category: scenario.category,
      ts: Date.now(),
    });
  };

  const categoryLabel = (cat: Scenario['category']): string => {
    const map: Record<Scenario['category'], { en: string; ar: string }> = {
      food:         { en: 'Food Temptation',     ar: 'إغراء الأكل' },
      social:       { en: 'Social Pressure',     ar: 'ضغط اجتماعي' },
      impulse:      { en: 'Impulse Trigger',     ar: 'محفّز اندفاع' },
      emotional:    { en: 'Mood Spending',       ar: 'صرف عاطفي' },
      investment:   { en: 'Investment Quest',    ar: 'تحدي استثماري' },
      saving:       { en: 'Saving Opportunity',  ar: 'فرصة ادخار' },
      subscription: { en: 'Subscription Review', ar: 'مراجعة اشتراك' },
    };
    return map[cat][lang];
  };

  return (
    <div className="flex flex-col min-h-[100dvh] p-6 pt-12 pb-24 relative overflow-hidden text-white">
      <div className="flex justify-between items-center mb-8">
        <Badge value={virtualBalance.toLocaleString() + ' SAR'} icon={<Coins className="w-4 h-4 text-accent" />} />
        <Badge value={t('challenge.score_label') + ': ' + score} icon={<TrendingUp className="w-4 h-4 text-green-500" />} />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{t('challenge.label')}</span>
          <span className="text-white/30">·</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full border border-violet-500/20">
            {categoryLabel(scenario.category)}
          </span>
        </div>
        <h1 className="text-[22px] font-bold leading-tight mb-4 text-white">
          {scenario.scenario[lang]}
        </h1>
        <p className="text-xs font-semibold text-red-300 bg-red-500/[0.08] border border-red-500/20 inline-block px-3 py-1 rounded-full">
          {scenario.risk[lang]}
        </p>
        <p className="text-xs text-white/20 font-bold mt-4 flex items-center justify-center gap-1.5">
          <Brain className="w-3 h-3" /> {t('challenge.microcopy')}
        </p>
      </motion.div>

      <div className="grid gap-4 flex-1">
        <AnimatePresence>
          {!selected ? scenario.choices.map((choice, i) => (
            <motion.div
              key={choice.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, type: 'spring' }}
            >
              <div
                role="button"
                tabIndex={0}
                aria-label={choice.text[lang]}
                className="cursor-pointer glass-card hover:bg-white/[0.05] rounded-2xl p-4 flex items-center gap-4 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                onClick={() => handleSelect(choice)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(choice);
                  }
                }}
                data-testid={`challenge-choice-${choice.id}`}
              >
                <div className="text-2xl bg-white/[0.04] border border-white/[0.06] w-12 h-12 rounded-xl flex items-center justify-center shrink-0">{choice.emoji}</div>
                <div className="flex-1 font-semibold text-[15px] leading-tight text-white">{choice.text[lang]}</div>
                <ArrowRight className="w-4 h-4 text-white/30 shrink-0" />
              </div>
            </motion.div>
          )) : null}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected && reaction && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              selected.scoreDiff < 0
                ? { opacity: 1, scale: 1, x: [0, -12, 12, -8, 8, -4, 4, 0] }
                : { opacity: 1, scale: 1 }
            }
            transition={selected.scoreDiff < 0 ? { x: { duration: 0.55, delay: 0.1 } } : undefined}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center overflow-hidden"
          >
            {/* Cinematic glow — color reflects decision outcome */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
              className={`absolute inset-0 pointer-events-none ${
                selected.scoreDiff > 0
                  ? 'bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.28),transparent_65%)]'
                  : selected.scoreDiff < 0
                  ? 'bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.24),transparent_65%)]'
                  : 'bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.20),transparent_65%)]'
              }`}
            />
            {/* Confetti particles only on good decisions */}
            {selected.scoreDiff > 0 && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 14 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: '110%', x: `${(i * 7) % 95}%`, opacity: 1, rotate: 0 }}
                    animate={{ y: '-20%', opacity: [1, 1, 0], rotate: 180 }}
                    transition={{ duration: 1.8, delay: 0.2 + (i % 6) * 0.07, ease: 'easeOut' }}
                    className="absolute w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: ['#10b981', '#a78bfa', '#f0abfc', '#fbbf24'][i % 4] }}
                  />
                ))}
              </div>
            )}
            <div className="relative z-10 flex flex-col items-center w-full">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', bounce: 0.6, delay: 0.2 }}
              className="text-8xl mb-6 drop-shadow-2xl"
            >
              {reaction.emoji}
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 bg-violet-500/10 px-3 py-1.5 rounded-full border border-violet-500/20 mb-4"
            >
              <Brain className="w-3 h-3" /> {lang === 'ar' ? 'تحليل المدرّب' : 'Coach Analysis'}
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-black mb-2 max-w-md"
            >
              {reaction.headline}
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground font-medium mb-10 max-w-md"
            >
              {reaction.sub}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-4 w-full max-w-sm mb-8"
            >
              <div className="glass-card rounded-2xl p-4 text-center">
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-1.5">{t('challenge.balance')}</p>
                <div className={`font-bold text-xl flex items-center justify-center gap-1 tabular-nums ${selected.balanceDiff < 0 ? 'text-red-300' : selected.balanceDiff > 0 ? 'text-emerald-300' : 'text-white/60'}`}>
                  <AnimatedCounter value={selected.balanceDiff} />
                </div>
              </div>
              <div className="glass-card rounded-2xl p-4 text-center">
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-1.5">{t('challenge.score_label')}</p>
                <div className={`font-bold text-xl flex items-center justify-center gap-1 tabular-nums ${selected.scoreDiff < 0 ? 'text-red-300' : 'text-emerald-300'}`}>
                  <AnimatedCounter value={selected.scoreDiff} prefix="+" />
                </div>
              </div>
            </motion.div>

            {selected.scoreDiff > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: 'spring' }}
                className="bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold px-6 py-3 rounded-full border border-amber-500/30 mb-8"
              >
                +{selected.scoreDiff} XP
              </motion.div>
            )}

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="w-full max-w-sm flex flex-col gap-3"
            >
              <Button
                size="lg"
                className="w-full h-14 rounded-2xl text-base font-bold bg-violet-600 hover:bg-violet-500 text-white border-0 cta-glow active:scale-[0.98] transition-all"
                onClick={() => setLocation('/dashboard')}
                data-testid="btn-continue-result"
              >
                {t('challenge.continue')} <ArrowRight className="ms-2 w-4 h-4" />
              </Button>
              <button
                onClick={nextQuest}
                className="text-xs font-bold text-white/40 hover:text-white/70 transition-colors underline underline-offset-4"
                data-testid="btn-another-quest"
              >
                {lang === 'ar' ? 'تحدي ثاني →' : 'Another quest →'}
              </button>
            </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Badge({ value, icon }: { value: string, icon: React.ReactNode }) {
  return (
    <div className="glass-card px-3.5 py-1.5 rounded-full font-semibold flex items-center gap-1.5 text-xs text-white/80 tabular-nums">
      {icon} {value}
    </div>
  );
}

function AnimatedCounter({ value, prefix = '' }: { value: number, prefix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const increment = end / (1000 / 16);
    const timer = setInterval(() => {
      start += increment;
      if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>{value > 0 ? prefix : ''}{count}</span>
  );
}
