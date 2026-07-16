import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useAuth } from '@/lib/auth-context';
import { useGetProgress, useGetNextChallenge } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Flame, Star, Play, Loader2, Bot, ChevronRight } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { JOURNEY_META } from '@/lib/onboarding';
import { PageLoader } from '@/components/page-loader';

export default function Dashboard() {
  const { lang } = useLang();
  const { user } = useAuth();
  const { data: progress, isLoading: progressLoading } = useGetProgress();
  const { data: challenge, isLoading: challengeLoading } = useGetNextChallenge();

  const journeyMeta = progress?.journey ? JOURNEY_META[progress.journey] : null;
  const stageLabel: Record<string, { en: string; ar: string }> = {
    beginning: { en: 'Beginning', ar: 'البداية' },
    growth: { en: 'Growth', ar: 'النمو' },
    commitment: { en: 'Commitment', ar: 'الالتزام' },
    achievement: { en: 'Achievement', ar: 'الإنجاز' },
  };

  if (progressLoading) {
    return <PageLoader />;
  }

  const xpPct = progress ? Math.round(((100 - progress.xpToNextLevel) / 100) * 100) : 0;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 pt-8 pb-24 space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold text-[#071E2F]/50">{lang === 'ar' ? 'مرحباً بك' : 'Welcome'}</p>
          <h1 className="text-lg font-black">{user?.email?.split('@')[0] ?? (lang === 'ar' ? 'صديقنا' : 'Friend')}</h1>
        </div>
      </div>

      {/* Hero: journey + stage + level + streak + xp */}
      <div className="relative w-full rounded-3xl overflow-hidden glass-card-strong bg-gradient-primary p-6 text-white">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-xl shrink-0">
              {journeyMeta?.emoji ?? '🌱'}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                {lang === 'ar' ? `المستوى ${progress?.level ?? 1}` : `Level ${progress?.level ?? 1}`}
              </p>
              <p className="text-sm font-black">{journeyMeta?.label[lang] ?? (lang === 'ar' ? 'مسارك' : 'Your journey')}</p>
            </div>
          </div>
          <div className="text-end">
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{lang === 'ar' ? 'المرحلة' : 'Stage'}</p>
            <p className="text-sm font-black">{stageLabel[progress?.stage ?? 'beginning']![lang]}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <Link href="/streak">
            <div
              data-testid="link-streak-chip"
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur rounded-full px-3 py-1.5 cursor-pointer hover:bg-white/25 transition-colors"
            >
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-xs font-bold">{progress?.currentStreak ?? 0} {lang === 'ar' ? 'يوم متتالي' : 'day streak'}</span>
            </div>
          </Link>
          <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur rounded-full px-3 py-1.5">
            <Star className="w-3.5 h-3.5 fill-current text-amber-300" />
            <span className="text-xs font-bold tabular-nums">{(progress?.xp ?? 0).toLocaleString()} XP</span>
          </div>
        </div>

        <div className="relative h-1.5 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 start-0 bg-white rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpPct}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
        <p className="text-[10px] font-semibold opacity-70 mt-1.5">
          {progress?.xpToNextLevel ?? 100} {lang === 'ar' ? 'نقطة للمستوى القادم' : 'XP to next level'}
        </p>
      </div>

      {/* Current challenge */}
      <div className="glass-card rounded-3xl p-5">
        <p className="text-[10px] font-bold text-[#071E2F]/50 uppercase tracking-[0.15em] mb-2">
          {lang === 'ar' ? 'التحدي الحالي' : 'Current challenge'}
        </p>
        {challengeLoading || !challenge ? (
          <div className="h-24 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#A88BE8]" />
          </div>
        ) : (
          <>
            <h3 className="font-bold text-base leading-snug mb-4">{challenge.scenario[lang]}</h3>
            <Link href="/challenge">
              <Button
                size="lg"
                data-testid="btn-start-challenge"
                className="w-full h-14 text-base rounded-2xl cta-glow bg-gradient-primary hover:opacity-90 transition-all active:scale-[0.98] group text-white border-0"
              >
                <span className="flex items-center font-bold">
                  {lang === 'ar' ? 'ابدأ تحدي اليوم' : "Start today's challenge"}
                  <Play className="ms-2 w-4 h-4 fill-current group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Button>
            </Link>
          </>
        )}
      </div>

      {/* AI Assistant entry point */}
      <Link href="/assistant">
        <div
          data-testid="link-ai-assistant"
          className="glass-card rounded-2xl p-4 flex items-center gap-3.5 cursor-pointer hover:bg-[#F7F9FC] transition-colors"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-ai flex items-center justify-center shrink-0 shadow-sm">
            <Bot className="w-5 h-5 text-white" strokeWidth={2.25} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-sm">{lang === 'ar' ? 'تحدث مع مساعدك المالي' : 'Talk to your AI assistant'}</p>
            <p className="text-xs text-[#071E2F]/50">{lang === 'ar' ? 'نصائح وتحفيز مبني على تقدّمك' : 'Advice and coaching based on your progress'}</p>
          </div>
          <ChevronRight className={`w-4 h-4 text-[#071E2F]/30 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
        </div>
      </Link>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1.5">{lang === 'ar' ? 'الرصيد' : 'Balance'}</p>
          <p className="font-bold text-base tabular-nums">{(progress?.virtualBalance ?? 0).toLocaleString()}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1.5">{lang === 'ar' ? 'النقاط' : 'Score'}</p>
          <p className="font-bold text-base text-[#F8C6C4] tabular-nums">{progress?.score ?? 0}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1.5">{lang === 'ar' ? 'الأطول' : 'Best streak'}</p>
          <p className="font-bold text-base text-amber-500 tabular-nums">{progress?.longestStreak ?? 0}</p>
        </div>
      </div>
    </motion.div>
  );
}
