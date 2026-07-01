import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Trophy, Target, Star, LockKeyhole, Play, Brain, Sparkles, Zap, PiggyBank, Users } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { profileLabel, getProfileInsights, getFinancialMood, getDetectedPatterns } from '@/lib/coach';

export default function Dashboard() {
  const { t, lang } = useLang();
  const { virtualBalance, level, xp, score, streak, personality, xpGained, setXpGained, profile, decisionHistory } = useAppStore();
  const insights = useMemo(() => getProfileInsights(profile, decisionHistory, lang), [profile, decisionHistory, lang]);
  const mood = useMemo(() => getFinancialMood(profile, decisionHistory, lang), [profile, decisionHistory, lang]);
  const patterns = useMemo(() => getDetectedPatterns(decisionHistory, profile, lang), [decisionHistory, profile, lang]);
  const [insightIdx, setInsightIdx] = useState(0);
  useEffect(() => {
    if (insights.length <= 1) return undefined;
    const id = setInterval(() => setInsightIdx(i => (i + 1) % insights.length), 4500);
    return () => clearInterval(id);
  }, [insights.length]);
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    if (xpGained > 0) {
      setShowReward(true);
      const timer = setTimeout(() => {
        setShowReward(false);
        setXpGained(0);
      }, 3000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [xpGained, setXpGained]);

  const getAvatarEmoji = () => {
    if (!personality) return "😎";
    if (personality.includes("👑")) return "👑";
    if (personality.includes("❤️")) return "❤️";
    if (personality.includes("⚖️")) return "⚖️";
    if (personality.includes("🚀")) return "🚀";
    return "😎";
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-8 pb-24 space-y-6"
    >
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-4 right-4 z-50 bg-gradient-to-r from-amber-400 to-amber-600 text-amber-950 p-4 rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center font-bold text-sm"
          >
            +{xpGained} XP — {t('dashboard.xp_banner')}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative w-full rounded-3xl overflow-hidden glass-card-strong p-6 flex flex-col items-center">
        <div className="absolute top-4 end-4 bg-white/[0.04] text-orange-300 px-2.5 py-1 rounded-full font-semibold flex items-center gap-1 text-[11px] border border-white/[0.06]">
          <Flame className="w-3 h-3" /> {streak} {t('dashboard.days')}
        </div>

        <div className="w-16 h-16 bg-white/[0.06] backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl border border-white/[0.08] mb-3">
          {getAvatarEmoji()}
        </div>

        <h2 className="font-bold text-base text-white mb-1">{personality || t('dashboard.beginner')}</h2>
        <p className="text-[11px] text-center text-white/35 font-medium mb-3">{t('dashboard.microcopy')}</p>
        <div className="flex items-center gap-1.5 text-white/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-4">
          <Star className="w-3 h-3 fill-current text-violet-400" /> Level {level}
        </div>

        <div className="w-full relative">
          <Progress value={xp} className="h-1.5 bg-white/[0.06] [&>div]:bg-gradient-to-r [&>div]:from-violet-500 [&>div]:to-violet-400" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-1.5">{t('dashboard.balance')}</p>
          <p className="font-bold text-base text-white tabular-nums">{virtualBalance.toLocaleString()}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-1.5">{t('dashboard.score')}</p>
          <p className="font-bold text-base text-emerald-400 tabular-nums">{score}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-1.5">{t('dashboard.streak')}</p>
          <p className="font-bold text-base text-orange-300 tabular-nums">{streak}<span className="text-[10px] text-white/40 ms-1">{t('dashboard.days')}</span></p>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold flex items-center gap-2"><Trophy className="w-4 h-4 text-accent" /> {t('dashboard.badges')}</h2>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide px-0.5">
          <div className="glass-card rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px]">
            <span className="text-xl mb-1">💰</span>
            <span className="text-[10px] font-semibold text-white/70">Saver</span>
          </div>
          <div className="glass-card rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px]">
            <span className="text-xl mb-1">🎯</span>
            <span className="text-[10px] font-semibold text-white/70">Goal Setter</span>
          </div>
          <div className="glass-card rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px]">
            <span className="text-xl mb-1">🎉</span>
            <span className="text-[10px] font-semibold text-white/70">First Win</span>
          </div>
          <div className="bg-white/[0.02] border border-dashed border-white/10 rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px] opacity-60">
            <LockKeyhole className="w-5 h-5 mb-1 text-white/30" />
            <span className="text-[10px] font-semibold text-white/30">Locked</span>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5">
        <div className="flex gap-3 mb-4">
          <div className="bg-violet-500/10 p-2.5 rounded-xl h-fit">
            <Target className="w-5 h-5 text-violet-300" strokeWidth={2.25} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.15em] mb-1">{t('dashboard.goal_label')}</p>
            <h3 className="font-bold text-base text-white leading-tight">{t('dashboard.goal_title')}</h3>
            <p className="text-sm font-semibold mt-1 text-white/80 tabular-nums">680 <span className="text-white/40 font-medium">/ 1,200 SAR</span></p>
          </div>
          <div className="text-end shrink-0">
            <p className="text-lg font-bold text-violet-300 tabular-nums leading-tight">57%</p>
            <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mt-0.5">{lang === 'ar' ? 'تقدّم' : 'Progress'}</p>
          </div>
        </div>
        <div className="relative w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 bottom-0 start-0 bg-gradient-to-r from-violet-500 to-violet-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: "57%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <p className="text-[11px] text-end mt-2 text-white/50 font-medium">{t('dashboard.goal_pct')}</p>
      </div>

      {/* Financial Mood — live vibe state */}
      <motion.div
        key={mood.label}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative rounded-2xl overflow-hidden border p-4 flex items-center gap-3 ${
          mood.tone === 'positive' ? 'bg-emerald-500/[0.08] border-emerald-500/25' :
          mood.tone === 'danger'   ? 'bg-red-500/[0.08] border-red-500/25' :
          mood.tone === 'warning'  ? 'bg-amber-500/[0.08] border-amber-500/25' :
                                     'bg-violet-500/[0.06] border-violet-500/20'
        }`}
      >
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="text-3xl"
        >
          {mood.emoji}
        </motion.div>
        <div className="flex-1">
          <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white/40 mb-0.5">
            {lang === 'ar' ? 'مزاجك المالي' : 'Financial Mood'}
          </p>
          <p className={`text-base font-black ${
            mood.tone === 'positive' ? 'text-emerald-300' :
            mood.tone === 'danger'   ? 'text-red-300' :
            mood.tone === 'warning'  ? 'text-amber-300' :
                                       'text-white'
          }`}>
            {mood.label}
          </p>
        </div>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className={`w-1.5 h-1.5 rounded-full ${
            mood.tone === 'positive' ? 'bg-emerald-400' :
            mood.tone === 'danger'   ? 'bg-red-400' :
            mood.tone === 'warning'  ? 'bg-amber-400' :
                                       'bg-violet-400'
          }`}
        />
      </motion.div>

      {/* Behavioral Profile — AI Coach */}
      <div className="relative rounded-3xl overflow-hidden glass-card p-5">

        <div className="flex items-center justify-between mb-1 relative">
          <div className="flex items-center gap-2">
            <div className="bg-violet-500/15 p-1.5 rounded-lg">
              <Brain className="w-4 h-4 text-violet-400" />
            </div>
            <h2 className="font-black text-white text-sm">{t('profile.title')}</h2>
          </div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-violet-400"
          />
        </div>
        <p className="text-[11px] text-white/40 mb-5 relative">{t('profile.sub')}</p>

        <div className="space-y-3 mb-5 relative">
          <MetricBar
            icon={<Zap className="w-3.5 h-3.5" />}
            label={t('profile.impulse')}
            value={profile.impulseRisk}
            tier={profileLabel('impulseRisk', profile.impulseRisk, lang)}
            color="from-red-500 to-orange-400"
            inverse
          />
          <MetricBar
            icon={<Users className="w-3.5 h-3.5" />}
            label={t('profile.social')}
            value={profile.socialPressure}
            tier={profileLabel('socialPressure', profile.socialPressure, lang)}
            color="from-fuchsia-500 to-pink-400"
            inverse
          />
          <MetricBar
            icon={<Target className="w-3.5 h-3.5" />}
            label={t('profile.goal')}
            value={profile.goalCommitment}
            tier={profileLabel('goalCommitment', profile.goalCommitment, lang)}
            color="from-violet-500 to-fuchsia-500"
          />
          <MetricBar
            icon={<PiggyBank className="w-3.5 h-3.5" />}
            label={t('profile.saving')}
            value={profile.savingDiscipline}
            tier={profileLabel('savingDiscipline', profile.savingDiscipline, lang)}
            color="from-cyan-400 to-emerald-400"
          />
        </div>

        <div className="flex items-center justify-between bg-white/[0.04] border border-white/[0.06] rounded-2xl px-4 py-3 mb-4 relative">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px] font-bold text-white/60 uppercase tracking-wider">{t('profile.trigger')}</span>
          </div>
          <span className="text-sm font-black text-amber-400">
            {profileLabel('emotionalTrigger', profile.emotionalTrigger, lang)}
          </span>
        </div>

        {/* Coach Pulse — rotating insight */}
        <div className="relative bg-gradient-to-br from-violet-600/15 to-fuchsia-600/10 border border-violet-500/20 rounded-2xl p-4 overflow-hidden">
          <div className="flex items-center gap-1.5 mb-2">
            <Brain className="w-3 h-3 text-violet-400" />
            <span className="text-[10px] font-black text-violet-300 uppercase tracking-[0.15em]">{t('profile.coach_pulse')}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={insightIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="text-sm font-bold text-white leading-snug"
            >
              {insights[insightIdx] ?? t('profile.analyzing')}
            </motion.p>
          </AnimatePresence>
          {insights.length > 1 && (
            <div className="flex gap-1 mt-3">
              {insights.map((_, i) => (
                <div
                  key={i}
                  className={`h-0.5 flex-1 rounded-full transition-colors ${i === insightIdx ? 'bg-violet-400' : 'bg-white/10'}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pattern Detected — named behavioral patterns */}
      {patterns.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden glass-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-fuchsia-500/15 p-1.5 rounded-lg">
              <Sparkles className="w-4 h-4 text-fuchsia-400" />
            </div>
            <h2 className="font-black text-white text-sm">
              {lang === 'ar' ? 'أنماط رصدها الكوتش' : 'Patterns Detected'}
            </h2>
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="ms-auto w-2 h-2 rounded-full bg-fuchsia-400"
            />
          </div>
          <div className="space-y-2">
            {patterns.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`flex items-start gap-3 p-3 rounded-2xl border ${
                  p.severity === 'good'  ? 'bg-emerald-500/[0.06] border-emerald-500/20' :
                  p.severity === 'risk'  ? 'bg-red-500/[0.06] border-red-500/20' :
                                           'bg-amber-500/[0.06] border-amber-500/20'
                }`}
              >
                <div className="text-2xl leading-none">{p.emoji}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-black ${
                    p.severity === 'good' ? 'text-emerald-300' :
                    p.severity === 'risk' ? 'text-red-300' :
                                            'text-amber-300'
                  }`}>{p.label}</p>
                  <p className="text-[11px] text-white/50 leading-snug mt-0.5">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <Link href="/challenge">
        <Button size="lg" className="w-full h-14 text-base rounded-2xl cta-glow bg-violet-600 hover:bg-violet-500 transition-all active:scale-[0.98] group text-white border-0" data-testid="btn-start-challenge">
          <span className="flex items-center font-bold">
            {t('dashboard.cta')}
            <Play className="ms-2 w-4 h-4 fill-current group-hover:translate-x-0.5 transition-transform" />
          </span>
        </Button>
      </Link>
    </motion.div>
  );
}

function MetricBar({
  icon, label, value, tier, color, inverse = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tier: string;
  color: string;
  inverse?: boolean;
}) {
  const tierColor =
    inverse
      ? (value >= 65 ? 'text-red-400' : value >= 35 ? 'text-amber-400' : 'text-emerald-400')
      : (value >= 65 ? 'text-emerald-400' : value >= 35 ? 'text-amber-400' : 'text-white/50');

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2 text-white/70">
          <span className="text-white/50">{icon}</span>
          <span className="text-xs font-bold">{label}</span>
        </div>
        <span className={`text-[10px] font-black uppercase tracking-wider ${tierColor}`}>{tier}</span>
      </div>
      <div className="relative h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}
