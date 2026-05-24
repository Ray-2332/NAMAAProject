import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Coins, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';

const getChoices = (t: (key: string) => string) => [
  { id: 1, text: t('challenge.c1'), balanceDiff: -180, scoreDiff: -20, emoji: "💸", color: "border-red-500", msg: t('challenge.msg1'), subMsg: t('challenge.sub1') },
  { id: 2, text: t('challenge.c2'), balanceDiff: -60, scoreDiff: +15, emoji: "🍕", color: "border-fuchsia-500", msg: t('challenge.msg2'), subMsg: t('challenge.sub2') },
  { id: 3, text: t('challenge.c3'), balanceDiff: 0, scoreDiff: +30, emoji: "🏠", color: "border-violet-500", msg: t('challenge.msg3'), subMsg: t('challenge.sub3') },
  { id: 4, text: t('challenge.c4'), balanceDiff: -180, scoreDiff: +5, emoji: "💰", color: "border-cyan-500", msg: t('challenge.msg4'), subMsg: t('challenge.sub4') },
];

export default function Challenge() {
  const { t } = useLang();
  const choices = getChoices(t);
  const [selected, setSelected] = useState<typeof choices[0] | null>(null);
  const { virtualBalance, setVirtualBalance, score, setScore, setLastDecisionScore, setXpGained } = useAppStore();
  const [, setLocation] = useLocation();

  const handleSelect = (choice: typeof choices[0]) => {
    setSelected(choice);
    setVirtualBalance(prev => prev + choice.balanceDiff);
    setScore(prev => prev + choice.scoreDiff);
    setLastDecisionScore(choice.scoreDiff);
    setXpGained(Math.max(0, choice.scoreDiff));
  };

  return (
    <div className="flex flex-col min-h-[100dvh] p-6 pt-12 pb-24 relative overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      <div className="flex justify-between items-center mb-8">
        <Badge value={virtualBalance.toLocaleString() + " SAR"} icon={<Coins className="w-4 h-4 text-accent" />} />
        <Badge value={t('challenge.score_label') + ": " + score} icon={<TrendingUp className="w-4 h-4 text-green-500" />} />
      </div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-10 text-center"
      >
        <p className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-4">{t('challenge.label')}</p>
        <h1 className="text-3xl font-black leading-tight mb-4">
          {t('challenge.scenario')}
        </h1>
        <p className="text-sm font-bold text-red-500 bg-red-500/10 inline-block px-3 py-1 rounded-full">
          {t('challenge.risk')}
        </p>
        <p className="text-xs text-white/20 font-bold mt-4">{t('challenge.microcopy')}</p>
      </motion.div>

      <div className="grid gap-4 flex-1">
        <AnimatePresence>
          {!selected ? choices.map((choice, i) => (
            <motion.div
              key={choice.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, type: "spring" }}
            >
              <Card 
                className={`cursor-pointer hover:shadow-lg transition-all active:scale-[0.98] border-l-4 ${choice.color}`}
                onClick={() => handleSelect(choice)}
                data-testid={`challenge-choice-${choice.id}`}
              >
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="text-3xl bg-muted p-2 rounded-xl">{choice.emoji}</div>
                  <div className="flex-1 font-bold text-lg leading-tight">{choice.text}</div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground opacity-50" />
                </CardContent>
              </Card>
            </motion.div>
          )) : null}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.6, delay: 0.2 }}
              className="text-8xl mb-6 drop-shadow-2xl"
            >
              {selected.scoreDiff > 10 ? '🎉' : selected.scoreDiff < 0 ? '😬' : '🧠'}
            </motion.div>
            
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-black mb-2"
            >
              {selected.msg}
            </motion.h2>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground font-medium mb-10"
            >
              {selected.subMsg}
            </motion.p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-4 w-full max-w-sm mb-8"
            >
              <div className="bg-card border p-4 rounded-2xl shadow-sm">
                <p className="text-xs font-bold text-muted-foreground uppercase mb-1">{t('challenge.balance')}</p>
                <div className={`font-black text-2xl flex items-center justify-center gap-1 ${selected.balanceDiff < 0 ? 'text-red-500' : 'text-green-500'}`}>
                  <AnimatedCounter value={selected.balanceDiff} />
                </div>
              </div>
              <div className="bg-card border p-4 rounded-2xl shadow-sm">
                <p className="text-xs font-bold text-muted-foreground uppercase mb-1">{t('challenge.score_label')}</p>
                <div className={`font-black text-2xl flex items-center justify-center gap-1 ${selected.scoreDiff < 0 ? 'text-red-500' : 'text-green-500'}`}>
                  <AnimatedCounter value={selected.scoreDiff} prefix="+" />
                </div>
              </div>
            </motion.div>

            {selected.scoreDiff > 0 && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold px-6 py-3 rounded-full border border-amber-500/30 mb-8"
              >
                +{selected.scoreDiff} XP
              </motion.div>
            )}

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="w-full max-w-sm"
            >
              <Button 
                size="lg" 
                className="w-full h-16 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20"
                onClick={() => setLocation('/unlock')}
                data-testid="btn-continue-result"
              >
                {t('challenge.continue')} <ArrowRight className="ms-2" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Badge({ value, icon }: { value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-card border shadow-sm px-4 py-2 rounded-full font-bold flex items-center gap-2 text-sm">
      {icon} {value}
    </div>
  );
}

function AnimatedCounter({ value, prefix = "" }: { value: number, prefix?: string }) {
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
