import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { useQueryClient } from '@tanstack/react-query';
import {
  useGetNextChallenge,
  useSubmitDecision,
  getGetNextChallengeQueryKey,
  getGetProgressQueryKey,
  getGetAchievementsQueryKey,
  getGetActivityCalendarQueryKey,
} from '@workspace/api-client-react';
import type { ChoicePreview, DecisionResponse } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { REACTION_COPY } from '@/lib/reactions';
import { notifyNewAchievements } from '@/lib/achievement-toast';

export default function Challenge() {
  const { lang } = useLang();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: challenge, isLoading } = useGetNextChallenge();
  const decideMutation = useSubmitDecision();

  const [result, setResult] = useState<DecisionResponse | null>(null);
  const [pickedChoice, setPickedChoice] = useState<ChoicePreview | null>(null);

  const handleSelect = async (choice: ChoicePreview) => {
    if (!challenge || decideMutation.isPending) return;
    setPickedChoice(choice);
    try {
      const res = await decideMutation.mutateAsync({
        data: { challengeId: challenge.challengeId, choiceId: choice.id },
      });
      setResult(res);
      queryClient.setQueryData(getGetProgressQueryKey(), res.progress);
      await queryClient.invalidateQueries({ queryKey: getGetActivityCalendarQueryKey() });
      if (res.newlyUnlockedAchievements.length > 0) {
        await queryClient.invalidateQueries({ queryKey: getGetAchievementsQueryKey() });
        notifyNewAchievements(res.newlyUnlockedAchievements, lang);
      }
    } catch {
      setPickedChoice(null);
    }
  };

  const nextQuest = async () => {
    setResult(null);
    setPickedChoice(null);
    await queryClient.invalidateQueries({ queryKey: getGetNextChallengeQueryKey() });
  };

  const categoryLabel: Record<string, { en: string; ar: string }> = {
    food: { en: 'Food Temptation', ar: 'إغراء الأكل' },
    social: { en: 'Social Pressure', ar: 'ضغط اجتماعي' },
    impulse: { en: 'Impulse Trigger', ar: 'محفّز اندفاع' },
    emotional: { en: 'Mood Spending', ar: 'صرف عاطفي' },
    investment: { en: 'Investment Quest', ar: 'تحدي استثماري' },
    saving: { en: 'Saving Opportunity', ar: 'فرصة ادخار' },
    subscription: { en: 'Subscription Review', ar: 'مراجعة اشتراك' },
  };

  if (isLoading || !challenge) {
    return (
      <div className="flex items-center justify-center min-h-[100dvh]">
        <Loader2 className="w-8 h-8 animate-spin text-[#A88BE8]" />
      </div>
    );
  }

  const reaction = result ? REACTION_COPY[result.reaction.reasonCode] : null;

  return (
    <div className="flex flex-col min-h-[100dvh] p-6 pt-12 pb-24 relative overflow-hidden text-[#071E2F] bg-[#F7F9FC]">
      <div className="flex justify-center items-center mb-8">
        <span className="text-[10px] font-black text-[#F8C6C4] uppercase tracking-[0.2em]">
          {lang === 'ar' ? 'تحدي اليوم' : "TODAY'S CHALLENGE"}
        </span>
      </div>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A88BE8] bg-[#A88BE8]/10 px-2.5 py-0.5 rounded-full border border-[#A88BE8]/20">
            {categoryLabel[challenge.category]?.[lang] ?? challenge.category}
          </span>
        </div>
        <h1 className="text-[22px] font-bold leading-tight mb-4">{challenge.scenario[lang]}</h1>
        <p className="text-xs font-semibold text-red-500 bg-red-500/10 border border-red-500/20 inline-block px-3 py-1 rounded-full">
          {challenge.risk[lang]}
        </p>
      </motion.div>

      <div className="grid gap-4 flex-1">
        <AnimatePresence>
          {!pickedChoice
            ? challenge.choices.map((choice, i) => (
                <motion.div key={choice.id} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1, type: 'spring' }}>
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={choice.text[lang]}
                    className="cursor-pointer glass-card hover:bg-[#F7F9FC] rounded-2xl p-4 flex items-center gap-4 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8C6C4]"
                    onClick={() => handleSelect(choice)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelect(choice);
                      }
                    }}
                    data-testid={`challenge-choice-${choice.id}`}
                  >
                    <div className="text-2xl bg-[#071E2F]/5 border border-[#071E2F]/5 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                      {choice.emoji}
                    </div>
                    <div className="flex-1 font-semibold text-[15px] leading-tight">{choice.text[lang]}</div>
                    <ArrowRight className="w-4 h-4 text-[#071E2F]/30 shrink-0" />
                  </div>
                </motion.div>
              ))
            : null}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {pickedChoice && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center overflow-hidden"
          >
            {!result ? (
              <Loader2 className="w-10 h-10 animate-spin text-[#A88BE8]" />
            ) : (
              <div className="relative z-10 flex flex-col items-center w-full">
                <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.6, delay: 0.1 }} className="text-8xl mb-6 drop-shadow-lg">
                  {reaction?.emoji}
                </motion.div>

                <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="text-2xl font-black mb-2 max-w-md">
                  {reaction?.headline[lang]}
                </motion.h2>
                <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="text-[#071E2F]/60 font-medium mb-10 max-w-md">
                  {reaction?.sub[lang]}
                </motion.p>

                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="grid grid-cols-3 gap-3 w-full max-w-sm mb-8">
                  <div className="glass-card rounded-2xl p-3 text-center border border-[#071E2F]/5 bg-white shadow-sm">
                    <p className="text-[9px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1">{lang === 'ar' ? 'الرصيد' : 'Balance'}</p>
                    <p className={`font-bold text-base tabular-nums ${result.decision.balanceDiff < 0 ? 'text-red-500' : 'text-teal-500'}`}>
                      {result.decision.balanceDiff > 0 ? '+' : ''}{result.decision.balanceDiff}
                    </p>
                  </div>
                  <div className="glass-card rounded-2xl p-3 text-center border border-[#071E2F]/5 bg-white shadow-sm">
                    <p className="text-[9px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1">{lang === 'ar' ? 'النقاط' : 'Score'}</p>
                    <p className={`font-bold text-base tabular-nums ${result.decision.scoreDiff < 0 ? 'text-red-500' : 'text-teal-500'}`}>
                      {result.decision.scoreDiff > 0 ? '+' : ''}{result.decision.scoreDiff}
                    </p>
                  </div>
                  <div className="glass-card rounded-2xl p-3 text-center border border-[#071E2F]/5 bg-white shadow-sm">
                    <p className="text-[9px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1">XP</p>
                    <p className="font-bold text-base tabular-nums text-gradient-gold">+{result.decision.xpAwarded}</p>
                  </div>
                </motion.div>

                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="w-full max-w-sm flex flex-col gap-3">
                  <Button
                    size="lg"
                    className="w-full h-14 rounded-2xl text-base font-bold bg-gradient-primary hover:opacity-90 text-white shadow-md border-0 transition-all active:scale-[0.98]"
                    onClick={() => setLocation('/dashboard')}
                    data-testid="btn-continue-result"
                  >
                    {lang === 'ar' ? 'كمّل' : 'Continue'} <ArrowRight className="ms-2 w-4 h-4" />
                  </Button>
                  <button onClick={nextQuest} className="text-xs font-bold text-[#071E2F]/50 hover:text-[#071E2F]/80 transition-colors underline underline-offset-4" data-testid="btn-another-quest">
                    {lang === 'ar' ? 'تحدي ثاني →' : 'Another quest →'}
                  </button>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
