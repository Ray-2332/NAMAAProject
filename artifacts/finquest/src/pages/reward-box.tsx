import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQueryClient } from '@tanstack/react-query';
import {
  useGetAchievements,
  useClaimAchievement,
  getGetAchievementsQueryKey,
  getGetProgressQueryKey,
  getGetActivityCalendarQueryKey,
} from '@workspace/api-client-react';
import type { AchievementCode, AchievementClaimResult } from '@workspace/api-client-react';
import { Sparkles, Loader2 } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { PageLoader } from '@/components/page-loader';

export default function RewardBox() {
  const { lang } = useLang();
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetAchievements();
  const claimMutation = useClaimAchievement();
  const [opening, setOpening] = useState<AchievementCode | null>(null);
  const [claimed, setClaimed] = useState<AchievementClaimResult | null>(null);

  const boxes = (data?.achievements ?? []).filter((a) => a.unlocked && !a.claimed);

  const handleOpen = async (code: AchievementCode) => {
    if (claimMutation.isPending) return;
    setOpening(code);
    try {
      const result = await claimMutation.mutateAsync({ code });
      setClaimed(result);
      queryClient.setQueryData(getGetProgressQueryKey(), result.progress);
      await queryClient.invalidateQueries({ queryKey: getGetAchievementsQueryKey() });
      await queryClient.invalidateQueries({ queryKey: getGetActivityCalendarQueryKey() });
    } finally {
      setOpening(null);
    }
  };

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 pt-10 pb-24 space-y-6">
      <div className="text-center">
        <h1 className="text-xl font-black mb-1">{lang === 'ar' ? 'صندوق المكافآت' : 'Reward Box'}</h1>
        <p className="text-sm text-[#071E2F]/50">
          {lang === 'ar' ? 'افتح صناديقك واحصل على نقاط خبرة إضافية' : 'Open your boxes for bonus XP'}
        </p>
      </div>

      {boxes.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-16 gap-3">
          <div className="text-5xl">🎁</div>
          <p className="text-sm text-[#071E2F]/50 max-w-[220px]">
            {lang === 'ar'
              ? 'لا توجد صناديق جاهزة الآن. أكمل تحديات وعادات لفتح المزيد!'
              : 'No boxes ready yet. Complete challenges and habits to unlock more!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {boxes.map((a) => (
            <button
              key={a.code}
              data-testid={`reward-box-${a.code}`}
              onClick={() => handleOpen(a.code)}
              disabled={claimMutation.isPending}
              className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2 text-center active:scale-[0.97] transition-transform disabled:opacity-50"
            >
              <motion.div
                animate={opening === a.code ? { rotate: [0, -8, 8, -8, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center text-2xl shadow-md"
              >
                {opening === a.code ? <Loader2 className="w-6 h-6 text-white animate-spin" /> : '🎁'}
              </motion.div>
              <p className="font-bold text-xs leading-snug">{a.title[lang]}</p>
              <p className="text-[10px] font-semibold text-gradient-gold">+{a.rewardXp} XP</p>
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {claimed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', bounce: 0.6 }}
              className="text-7xl mb-6"
            >
              {claimed.achievement.emoji}
            </motion.div>
            <h2 className="text-2xl font-black mb-2">{lang === 'ar' ? 'مبروك!' : 'Congrats!'}</h2>
            <p className="text-[#071E2F]/60 font-medium mb-2 max-w-xs">{claimed.achievement.title[lang]}</p>
            <p className="text-3xl font-black text-gradient-gold mb-10">+{claimed.achievement.rewardXp} XP</p>
            <button
              data-testid="btn-close-reward"
              onClick={() => setClaimed(null)}
              className="w-full max-w-sm h-14 rounded-2xl text-base font-bold bg-gradient-primary text-white shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {lang === 'ar' ? 'رائع!' : 'Awesome!'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
