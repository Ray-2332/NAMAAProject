import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useGetActivityCalendar } from '@workspace/api-client-react';
import { useLang } from '@/lib/i18n-context';
import {
  monthKeyUtc,
  addMonthsUtc,
  monthLabel,
  weekdayLabels,
  firstWeekdayOfMonthUtc,
  todayUtcStr,
} from '@/lib/calendar';

export default function CalendarPage() {
  const { lang, isRTL } = useLang();
  const [cursor, setCursor] = useState(() => addMonthsUtc(new Date(), 0));
  const { data, isLoading } = useGetActivityCalendar({ month: monthKeyUtc(cursor) });

  const today = todayUtcStr();
  const isCurrentMonth = monthKeyUtc(cursor) === monthKeyUtc(new Date());
  const leadingBlanks = firstWeekdayOfMonthUtc(cursor);
  const days = data?.days ?? [];

  const activeCount = days.filter((d) => d.active).length;
  const badgeCount = days.reduce((sum, d) => sum + d.achievementCodes.length, 0);

  // Chevron direction follows visual layout, not language — "previous" is
  // always the leading arrow, "next" the trailing one, regardless of RTL.
  const PrevIcon = isRTL ? ChevronRight : ChevronLeft;
  const NextIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 pt-10 pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <button
          data-testid="calendar-prev-month"
          onClick={() => setCursor((c) => addMonthsUtc(c, -1))}
          className="w-9 h-9 rounded-full glass-card flex items-center justify-center"
        >
          <PrevIcon className="w-4 h-4" />
        </button>
        <h1 className="font-black text-base">{monthLabel(cursor, lang)}</h1>
        <button
          data-testid="calendar-next-month"
          onClick={() => setCursor((c) => addMonthsUtc(c, 1))}
          disabled={isCurrentMonth}
          className="w-9 h-9 rounded-full glass-card flex items-center justify-center disabled:opacity-30"
        >
          <NextIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-4 text-xs font-semibold text-[#071E2F]/50">
        <span>{lang === 'ar' ? `${activeCount} يوم نشط` : `${activeCount} active days`}</span>
        <span className="w-1 h-1 rounded-full bg-[#071E2F]/20" />
        <span>{lang === 'ar' ? `${badgeCount} إنجاز` : `${badgeCount} badges`}</span>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-[#A88BE8]" />
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-4">
          <div className="grid grid-cols-7 gap-1.5 mb-2">
            {weekdayLabels(lang).map((w) => (
              <div key={w} className="text-center text-[9px] font-bold text-[#071E2F]/40 uppercase">
                {w}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: leadingBlanks }).map((_, i) => (
              <div key={`blank-${i}`} />
            ))}
            {days.map((d) => {
              const isToday = d.date === today;
              const dayNum = Number(d.date.slice(-2));
              return (
                <div
                  key={d.date}
                  data-testid={`calendar-day-${d.date}`}
                  className={`relative aspect-square rounded-lg flex items-center justify-center text-[11px] font-bold tabular-nums ${
                    d.active ? 'bg-gradient-primary text-white' : 'bg-[#071E2F]/5 text-[#071E2F]/60'
                  } ${isToday ? 'ring-2 ring-[#A88BE8] ring-offset-1' : ''}`}
                >
                  {dayNum}
                  {d.achievementCodes.length > 0 && <span className="absolute -top-1 -end-1 text-[10px]">🏅</span>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}
