import { motion } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/lib/auth-context';
import { useGetProgress, useGetDecisionHistory } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Star, Trophy, Target, Flame, Map, LogOut, CalendarDays, ChevronRight } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { JOURNEY_META } from '@/lib/onboarding';
import { PageLoader } from '@/components/page-loader';

export default function Profile() {
  const { lang } = useLang();
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { data: progress, isLoading } = useGetProgress();
  const { data: history } = useGetDecisionHistory({ limit: 1, offset: 0 });

  const journeyMeta = progress?.journey ? JOURNEY_META[progress.journey] : null;

  const handleLogout = async () => {
    await logout();
    setLocation('/');
  };

  if (isLoading) {
    return <PageLoader />;
  }

  const stats = [
    { icon: Star, color: 'text-amber-500', label: lang === 'ar' ? 'إجمالي XP' : 'Total XP', value: (progress?.xp ?? 0).toLocaleString() },
    { icon: Target, color: 'text-[#F8C6C4]', label: lang === 'ar' ? 'النقاط' : 'Score', value: progress?.score ?? 0 },
    { icon: Flame, color: 'text-orange-500', label: lang === 'ar' ? 'أيام متتالية' : 'Streak', value: progress?.currentStreak ?? 0 },
    { icon: Trophy, color: 'text-[#A88BE8]', label: lang === 'ar' ? 'التحديات المكتملة' : 'Challenges', value: history?.total ?? 0 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 pt-10 pb-24 space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center text-4xl shadow-lg mb-4">
          {journeyMeta?.emoji ?? '🙂'}
        </div>
        <h1 className="text-xl font-black">{user?.email?.split('@')[0]}</h1>
        <div className="inline-flex items-center gap-1 mt-2 bg-gradient-gold text-white text-xs font-bold px-3 py-1 rounded-full">
          {lang === 'ar' ? `المستوى ${progress?.level ?? 1}` : `Level ${progress?.level ?? 1}`}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass-card rounded-2xl p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-[#071E2F]/5 flex items-center justify-center shrink-0 ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider">{s.label}</p>
                <p className="font-bold text-base tabular-nums">{s.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {journeyMeta && (
        <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${journeyMeta.color} flex items-center justify-center shrink-0 text-white`}>
            <Map className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider">{lang === 'ar' ? 'مسارك' : 'Your journey'}</p>
            <p className="font-bold text-base">{journeyMeta.label[lang]}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        <Link href="/streak">
          <button
            data-testid="link-profile-streak"
            className="w-full glass-card rounded-2xl p-4 flex items-center gap-3 hover:bg-[#F7F9FC] transition-colors text-start"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <span className="flex-1 font-bold text-sm">{lang === 'ar' ? 'سلسلة الأيام' : 'Daily streak'}</span>
            <ChevronRight className={`w-4 h-4 text-[#071E2F]/30 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </Link>
        <Link href="/calendar">
          <button
            data-testid="link-profile-calendar"
            className="w-full glass-card rounded-2xl p-4 flex items-center gap-3 hover:bg-[#F7F9FC] transition-colors text-start"
          >
            <div className="w-10 h-10 rounded-xl bg-[#A88BE8]/10 text-[#A88BE8] flex items-center justify-center shrink-0">
              <CalendarDays className="w-5 h-5" />
            </div>
            <span className="flex-1 font-bold text-sm">{lang === 'ar' ? 'التقويم' : 'Calendar'}</span>
            <ChevronRight className={`w-4 h-4 text-[#071E2F]/30 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </Link>
      </div>

      <Button
        variant="ghost"
        onClick={handleLogout}
        data-testid="btn-logout"
        className="w-full h-12 rounded-2xl text-sm font-bold text-red-500 hover:text-red-600 hover:bg-red-50"
      >
        <LogOut className="w-4 h-4 me-2" />
        {lang === 'ar' ? 'تسجيل الخروج' : 'Log out'}
      </Button>
    </motion.div>
  );
}
