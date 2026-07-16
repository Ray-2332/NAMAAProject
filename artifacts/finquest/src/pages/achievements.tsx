import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Gift, Lock, Check } from 'lucide-react';
import { useGetAchievements } from '@workspace/api-client-react';
import { useLang } from '@/lib/i18n-context';
import { PageLoader } from '@/components/page-loader';

export default function Achievements() {
  const { lang } = useLang();
  const { data, isLoading } = useGetAchievements();

  if (isLoading) {
    return <PageLoader />;
  }

  const achievements = data?.achievements ?? [];
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const unclaimedCount = achievements.filter((a) => a.unlocked && !a.claimed).length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 pt-10 pb-24 space-y-6">
      <div className="text-center">
        <h1 className="text-xl font-black mb-1">{lang === 'ar' ? 'الإنجازات' : 'Achievements'}</h1>
        <p className="text-sm text-[#071E2F]/50">
          {lang === 'ar'
            ? `فتحت ${unlockedCount} من ${achievements.length} شارة`
            : `Unlocked ${unlockedCount} of ${achievements.length} badges`}
        </p>
      </div>

      {unclaimedCount > 0 && (
        <Link href="/reward-box">
          <button
            data-testid="link-reward-box-banner"
            className="w-full bg-gradient-gold rounded-2xl p-4 flex items-center gap-3 text-white shadow-md active:scale-[0.98] transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 text-start">
              <p className="font-bold text-sm">
                {lang === 'ar' ? `لديك ${unclaimedCount} صندوق جاهز` : `${unclaimedCount} reward box ready`}
              </p>
              <p className="text-xs opacity-80">{lang === 'ar' ? 'اضغط لفتحه' : 'Tap to open it'}</p>
            </div>
          </button>
        </Link>
      )}

      <div className="grid grid-cols-2 gap-3">
        {achievements.map((a) => (
          <div
            key={a.code}
            data-testid={`achievement-card-${a.code}`}
            className={`glass-card rounded-2xl p-4 flex flex-col items-center text-center gap-2 ${
              a.unlocked ? '' : 'opacity-60'
            }`}
          >
            <div
              className={`relative w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                a.unlocked ? 'bg-gradient-gold shadow-md' : 'bg-[#071E2F]/5'
              }`}
            >
              {a.unlocked ? a.emoji : <Lock className="w-5 h-5 text-[#071E2F]/30" />}
              {a.claimed && (
                <div className="absolute -top-1 -end-1 w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center border-2 border-white">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
              )}
            </div>
            <p className="font-bold text-xs leading-snug">{a.title[lang]}</p>
            {!a.unlocked && (
              <div className="w-full">
                <div className="relative h-1 bg-[#071E2F]/10 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 start-0 bg-[#A88BE8] rounded-full"
                    style={{ width: `${Math.min(100, (a.progressCurrent / a.progressTarget) * 100)}%` }}
                  />
                </div>
                <p className="text-[9px] font-semibold text-[#071E2F]/40 mt-1 tabular-nums">
                  {a.progressCurrent}/{a.progressTarget}
                </p>
              </div>
            )}
            {a.unlocked && (
              <p className="text-[9px] font-semibold text-[#071E2F]/40">
                {lang === 'ar' ? `+${a.rewardXp} خبرة` : `+${a.rewardXp} XP`}
              </p>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
