import { motion } from 'framer-motion';
import { useQueryClient } from '@tanstack/react-query';
import { Check } from 'lucide-react';
import {
  useGetHabits,
  useCompleteHabit,
  getGetHabitsQueryKey,
  getGetProgressQueryKey,
  getGetAchievementsQueryKey,
  getGetActivityCalendarQueryKey,
} from '@workspace/api-client-react';
import type { HabitCode } from '@workspace/api-client-react';
import { useLang } from '@/lib/i18n-context';
import { notifyNewAchievements } from '@/lib/achievement-toast';
import { PageLoader } from '@/components/page-loader';

export default function Habits() {
  const { lang } = useLang();
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetHabits();
  const completeMutation = useCompleteHabit();

  const habits = data?.habits ?? [];
  const doneCount = habits.filter((h) => h.completedToday).length;

  const handleComplete = async (code: HabitCode) => {
    if (completeMutation.isPending) return;
    try {
      const result = await completeMutation.mutateAsync({ code });
      queryClient.setQueryData(getGetProgressQueryKey(), result.progress);
      await queryClient.invalidateQueries({ queryKey: getGetHabitsQueryKey() });
      await queryClient.invalidateQueries({ queryKey: getGetActivityCalendarQueryKey() });
      if (result.newlyUnlockedAchievements.length > 0) {
        await queryClient.invalidateQueries({ queryKey: getGetAchievementsQueryKey() });
        notifyNewAchievements(result.newlyUnlockedAchievements, lang);
      }
    } catch {
      // no-op — 409 (already completed today) is surfaced by the disabled state, nothing else to recover
    }
  };

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 pt-10 pb-24 space-y-6">
      <div className="text-center">
        <h1 className="text-xl font-black mb-1">{lang === 'ar' ? 'عاداتي اليومية' : 'Daily Habits'}</h1>
        <p className="text-sm text-[#071E2F]/50">
          {lang === 'ar' ? `أكملت ${doneCount} من ${habits.length} اليوم` : `Completed ${doneCount} of ${habits.length} today`}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {habits.map((h) => (
          <button
            key={h.code}
            data-testid={`habit-item-${h.code}`}
            onClick={() => handleComplete(h.code)}
            disabled={h.completedToday || completeMutation.isPending}
            className={`w-full glass-card rounded-2xl p-4 flex items-center gap-3.5 text-start transition-all active:scale-[0.98] ${
              h.completedToday ? 'opacity-60' : 'hover:bg-[#F7F9FC]'
            }`}
          >
            <span className="text-2xl shrink-0 w-11 h-11 rounded-xl bg-[#071E2F]/5 border border-[#071E2F]/5 flex items-center justify-center">
              {h.emoji}
            </span>
            <span className={`text-[15px] font-semibold flex-1 leading-snug ${h.completedToday ? 'line-through' : ''}`}>
              {h.title[lang]}
            </span>
            {h.completedToday ? (
              <div className="w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
            ) : (
              <span className="text-[10px] font-bold text-gradient-gold shrink-0">+{h.xpReward} XP</span>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
