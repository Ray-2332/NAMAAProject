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
            className="fixed top-4 left-4 right-4 z-50 bg-gradient-to-r from-teal-400 to-teal-500 text-white p-4 rounded-2xl shadow-xl flex items-center justify-center font-bold text-sm"
          >
            +{xpGained} XP — {t('dashboard.xp_banner')}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative w-full rounded-3xl overflow-hidden glass-card-strong p-6 flex flex-col items-center text-center">
        <div className="absolute top-4 end-4 bg-[#071E2F]/5 text-amber-500 px-2.5 py-1 rounded-full font-semibold flex items-center gap-1 text-[11px] border border-[#071E2F]/5">
          <Flame className="w-3 h-3" /> {streak} {t('dashboard.days')}
        </div>

        <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center text-3xl border border-[#071E2F]/5 mb-3">
          {getAvatarEmoji()}
        </div>

        <h2 className="font-bold text-base text-[#071E2F] mb-1">{personality || t('dashboard.beginner')}</h2>
        <p className="text-[11px] text-center text-[#071E2F]/60 font-medium mb-3">{t('dashboard.microcopy')}</p>
        <div className="flex items-center gap-1.5 text-[#071E2F]/80 text-[10px] font-semibold uppercase tracking-[0.15em] mb-4">
          <Star className="w-3 h-3 fill-current text-[#F8C6C4]" /> Level {level}
        </div>

        <div className="w-full relative">
          <Progress value={xp} className="h-1.5 bg-[#071E2F]/5 [&>div]:bg-gradient-primary" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1.5">{t('dashboard.balance')}</p>
          <p className="font-bold text-base text-[#071E2F] tabular-nums">{virtualBalance.toLocaleString()}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1.5">{t('dashboard.score')}</p>
          <p className="font-bold text-base text-[#F8C6C4] tabular-nums">{score}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mb-1.5">{t('dashboard.streak')}</p>
          <p className="font-bold text-base text-amber-500 tabular-nums">{streak}<span className="text-[10px] text-[#071E2F]/50 ms-1">{t('dashboard.days')}</span></p>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold flex items-center gap-2 text-[#071E2F]"><Trophy className="w-4 h-4 text-[#F8C6C4]" /> {t('dashboard.badges')}</h2>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide px-0.5">
          <div className="glass-card rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px]">
            <span className="text-xl mb-1">💰</span>
            <span className="text-[10px] font-semibold text-[#071E2F]/70">Saver</span>
          </div>
          <div className="glass-card rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px]">
            <span className="text-xl mb-1">🎯</span>
            <span className="text-[10px] font-semibold text-[#071E2F]/70">Goal Setter</span>
          </div>
          <div className="glass-card rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px]">
            <span className="text-xl mb-1">🎉</span>
            <span className="text-[10px] font-semibold text-[#071E2F]/70">First Win</span>
          </div>
          <div className="bg-[#071E2F]/[0.02] border border-dashed border-[#071E2F]/10 rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[76px] opacity-60">
            <LockKeyhole className="w-5 h-5 mb-1 text-[#071E2F]/30" />
            <span className="text-[10px] font-semibold text-[#071E2F]/30">Locked</span>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5">
        <div className="flex gap-3 mb-4">
          <div className="bg-gradient-primary p-2.5 rounded-xl h-fit shadow-sm">
            <Target className="w-5 h-5 text-white" strokeWidth={2.25} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-[0.15em] mb-1">{t('dashboard.goal_label')}</p>
            <h3 className="font-bold text-base text-[#071E2F] leading-tight">{t('dashboard.goal_title')}</h3>
            <p className="text-sm font-semibold mt-1 text-[#071E2F]/80 tabular-nums">680 <span className="text-[#071E2F]/50 font-medium">/ 1,200 SAR</span></p>
          </div>
          <div className="text-end shrink-0">
            <p className="text-lg font-bold text-[#F8C6C4] tabular-nums leading-tight">57%</p>
            <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-wider mt-0.5">{lang === 'ar' ? 'تقدّم' : 'Progress'}</p>
          </div>
        </div>
        <div className="relative w-full h-1.5 bg-[#071E2F]/5 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 bottom-0 start-0 bg-gradient-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: "57%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <p className="text-[11px] text-end mt-2 text-[#071E2F]/50 font-medium">{t('dashboard.goal_pct')}</p>
      </div>

      {/* Financial Mood — live vibe state */}
      <motion.div
        key={mood.label}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative rounded-2xl overflow-hidden border p-4 flex items-center gap-3 bg-white shadow-sm ${
          mood.tone === 'positive' ? 'border-teal-200' :
          mood.tone === 'danger'   ? 'border-red-200' :
          mood.tone === 'warning'  ? 'border-amber-200' :
                                     'border-[#071E2F]/5'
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
          <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#071E2F]/50 mb-0.5">
            {lang === 'ar' ? 'مزاجك المالي' : 'Financial Mood'}
          </p>
          <p className={`text-base font-black ${
            mood.tone === 'positive' ? 'text-teal-600' :
            mood.tone === 'danger'   ? 'text-red-500' :
            mood.tone === 'warning'  ? 'text-amber-600' :
                                       'text-[#071E2F]'
          }`}>
            {mood.label}
          </p>
        </div>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className={`w-1.5 h-1.5 rounded-full ${
            mood.tone === 'positive' ? 'bg-teal-500' :
            mood.tone === 'danger'   ? 'bg-red-500' :
            mood.tone === 'warning'  ? 'bg-amber-500' :
                                       'bg-[#A88BE8]'
          }`}
        />
      </motion.div>

      {/* Behavioral Profile — AI Coach */}
      <div className="relative rounded-3xl overflow-hidden glass-card p-5">
        <div className="flex items-center justify-between mb-1 relative">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-ai p-1.5 rounded-lg shadow-sm">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <h2 className="font-black text-[#071E2F] text-sm">{t('profile.title')}</h2>
          </div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-[#69C6F2]"
          />
        </div>
        <p className="text-[11px] text-[#071E2F]/60 mb-5 relative">{t('profile.sub')}</p>

        <div className="space-y-3 mb-5 relative">
          <MetricBar
            icon={<Zap className="w-3.5 h-3.5" />}
            label={t('profile.impulse')}
            value={profile.impulseRisk}
            tier={profileLabel('impulseRisk', profile.impulseRisk, lang)}
            color="from-red-400 to-orange-400"
            inverse
          />
          <MetricBar
            icon={<Users className="w-3.5 h-3.5" />}
            label={t('profile.social')}
            value={profile.socialPressure}
            tier={profileLabel('socialPressure', profile.socialPressure, lang)}
            color="from-[#69C6F2] to-[#69C6F2]/80"
            inverse
          />
          <MetricBar
            icon={<Target className="w-3.5 h-3.5" />}
            label={t('profile.goal')}
            value={profile.goalCommitment}
            tier={profileLabel('goalCommitment', profile.goalCommitment, lang)}
            color="from-teal-400 to-teal-500"
          />
          <MetricBar
            icon={<PiggyBank className="w-3.5 h-3.5" />}
            label={t('profile.saving')}
            value={profile.savingDiscipline}
            tier={profileLabel('savingDiscipline', profile.savingDiscipline, lang)}
            color="from-teal-400 to-teal-500"
          />
        </div>

        <div className="flex items-center justify-between bg-[#F7F9FC] border border-[#071E2F]/5 rounded-2xl px-4 py-3 mb-4 relative">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#69C6F2]" />
            <span className="text-[11px] font-bold text-[#071E2F]/60 uppercase tracking-wider">{t('profile.trigger')}</span>
          </div>
          <span className="text-sm font-black text-[#7C5CD6]">
            {profileLabel('emotionalTrigger', profile.emotionalTrigger, lang)}
          </span>
        </div>

        {/* Coach Pulse */}
        <div className="relative bg-[#F7F9FC] border border-[#071E2F]/5 rounded-2xl p-4 overflow-hidden">
          <div className="flex items-center gap-1.5 mb-2">
            <Brain className="w-3 h-3 text-[#A88BE8]" />
            <span className="text-[10px] font-black text-[#A88BE8] uppercase tracking-[0.15em]">{t('profile.coach_pulse')}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={insightIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="text-sm font-bold text-[#071E2F] leading-snug"
            >
              {insights[insightIdx] ?? t('profile.analyzing')}
            </motion.p>
          </AnimatePresence>
          {insights.length > 1 && (
            <div className="flex gap-1 mt-3">
              {insights.map((_, i) => (
                <div
                  key={i}
                  className={`h-0.5 flex-1 rounded-full transition-colors ${i === insightIdx ? 'bg-[#A88BE8]' : 'bg-[#071E2F]/10'}`}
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
            <div className="bg-gradient-ai p-1.5 rounded-lg shadow-sm">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h2 className="font-black text-[#071E2F] text-sm">
              {lang === 'ar' ? 'أنماط رصدها الكوتش' : 'Patterns Detected'}
            </h2>
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="ms-auto w-2 h-2 rounded-full bg-[#69C6F2]"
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
                  p.severity === 'good'  ? 'bg-teal-50 border-teal-200' :
                  p.severity === 'risk'  ? 'bg-red-50 border-red-200' :
                                           'bg-amber-50 border-amber-200'
                }`}
              >
                <div className="text-2xl leading-none">{p.emoji}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-black ${
                    p.severity === 'good' ? 'text-teal-600' :
                    p.severity === 'risk' ? 'text-red-500' :
                                            'text-amber-600'
                  }`}>{p.label}</p>
                  <p className="text-[11px] text-[#071E2F]/60 leading-snug mt-0.5">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <Link href="/challenge">
        <Button size="lg" className="w-full h-14 text-base rounded-2xl cta-glow bg-gradient-primary hover:opacity-90 transition-all active:scale-[0.98] group text-white border-0" data-testid="btn-start-challenge">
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
      ? (value >= 65 ? 'text-red-500' : value >= 35 ? 'text-amber-500' : 'text-teal-500')
      : (value >= 65 ? 'text-teal-500' : value >= 35 ? 'text-amber-500' : 'text-[#071E2F]/50');

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2 text-[#071E2F]/70">
          <span className="text-[#071E2F]/50">{icon}</span>
          <span className="text-xs font-bold">{label}</span>
        </div>
        <span className={`text-[10px] font-black uppercase tracking-wider ${tierColor}`}>{tier}</span>
      </div>
      <div className="relative h-1.5 bg-[#071E2F]/5 rounded-full overflow-hidden">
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
