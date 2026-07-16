import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Flame, Trophy, CalendarDays } from 'lucide-react';
import { useGetProgress, useGetActivityCalendar } from '@workspace/api-client-react';
import { useLang } from '@/lib/i18n-context';
import { monthKeyUtc, todayUtcStr } from '@/lib/calendar';
import { PageLoader } from '@/components/page-loader';

const MILESTONES = [3, 7, 30];

export default function Streak() {
  const { lang } = useLang();
  const { data: progress, isLoading } = useGetProgress();
  const { data: calendar } = useGetActivityCalendar({ month: monthKeyUtc(new Date()) });

  if (isLoading) {
    return <PageLoader />;
  }

  const current = progress?.currentStreak ?? 0;
  const longest = progress?.longestStreak ?? 0;
  const today = todayUtcStr();
  const days = calendar?.days ?? [];
  const todayIdx = days.findIndex((d) => d.date === today);
  const strip = todayIdx >= 0 ? days.slice(Math.max(0, todayIdx - 6), todayIdx + 1) : [];
  const nextMilestone = MILESTONES.find((m) => m > longest) ?? null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 pt-10 pb-24 space-y-6">
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220 }}
          className="w-24 h-24 rounded-full bg-gradient-streak flex items-center justify-center shadow-lg mb-4"
        >
          <Flame className="w-12 h-12 text-white" strokeWidth={2.25} fill="currentColor" fillOpacity={0.15} />
        </motion.div>
        <p
          data-testid="streak-current"
          className="text-5xl font-black tabular-nums tracking-tight"
        >
          {current}
        </p>
        <p className="text-sm font-semibold text-[#071E2F]/50 mt-1">
          {lang === 'ar' ? 'يوم متتالي' : current === 1 ? 'day streak' : 'days streak'}
        </p>
      </div>

      <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
          <Trophy className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider">
            {lang === 'ar' ? 'أطول سلسلة' : 'Longest streak'}
          </p>
          <p className="font-bold text-base tabular-nums">{longest}</p>
        </div>
        {nextMilestone && (
          <p className="text-xs font-semibold text-[#071E2F]/40 whitespace-nowrap">
            {lang === 'ar' ? `${nextMilestone - longest} لهدف ${nextMilestone}` : `${nextMilestone - longest} to ${nextMilestone}`}
          </p>
        )}
      </div>

      <div className="glass-card rounded-2xl p-4">
        <p className="text-[10px] font-bold text-[#071E2F]/50 uppercase tracking-[0.15em] mb-3">
          {lang === 'ar' ? 'آخر 7 أيام' : 'Last 7 days'}
        </p>
        <div className="flex items-center justify-between gap-1.5">
          {strip.length === 0
            ? Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="w-8 h-8 rounded-lg bg-[#071E2F]/5" />
              ))
            : strip.map((d) => (
                <div key={d.date} className="flex flex-col items-center gap-1">
                  <div
                    data-testid={`streak-day-${d.date}`}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      d.active ? 'bg-gradient-streak' : 'bg-[#071E2F]/5'
                    }`}
                  >
                    {d.active && <Flame className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-[9px] font-semibold text-[#071E2F]/40 tabular-nums">
                    {Number(d.date.slice(-2))}
                  </span>
                </div>
              ))}
        </div>
      </div>

      <Link href="/calendar">
        <button
          data-testid="link-view-calendar"
          className="w-full glass-card rounded-2xl p-4 flex items-center gap-3 hover:bg-[#F7F9FC] transition-colors text-start"
        >
          <div className="w-10 h-10 rounded-xl bg-[#A88BE8]/10 text-[#A88BE8] flex items-center justify-center shrink-0">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-sm">{lang === 'ar' ? 'عرض التقويم الكامل' : 'View full calendar'}</p>
            <p className="text-xs text-[#071E2F]/50">
              {lang === 'ar' ? 'كل نشاطك وإنجازاتك بمكان واحد' : 'All your activity and badges in one place'}
            </p>
          </div>
        </button>
      </Link>
    </motion.div>
  );
}
