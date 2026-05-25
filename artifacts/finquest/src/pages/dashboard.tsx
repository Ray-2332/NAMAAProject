import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/app-context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Trophy, Target, Star, LockKeyhole, Play, Brain, Sparkles, Zap, PiggyBank, Users } from 'lucide-react';
import { useLang } from '@/lib/i18n';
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

      <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-violet-900/60 to-fuchsia-900/60 border border-white/10 p-6 flex flex-col items-center">
        <div className="absolute top-4 right-4 bg-orange-500/20 text-orange-500 px-3 py-1 rounded-full font-bold flex items-center gap-1 text-xs border border-orange-500/30">
          <Flame className="w-3 h-3" /> {streak} {t('dashboard.days')}
        </div>
        
        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(139,92,246,0.3)] border border-white/20 mb-3">
          {getAvatarEmoji()}
        </div>
        
        <h2 className="font-bold text-lg text-white mb-1">{personality || t('dashboard.beginner')}</h2>
        <p className="text-xs text-center text-white/20 font-bold mt-2 mb-2">{t('dashboard.microcopy')}</p>
        <div className="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-wider mb-4">
          <Star className="w-3 h-3 fill-current" /> Level {level}
        </div>
        
        <div className="w-full relative">
          <Progress value={xp} className="h-2 bg-black/20 [&>div]:bg-white" />
          <motion.div 
            className="absolute top-0 bottom-0 left-0 bg-white/30"
            animate={{ x: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            style={{ width: "20%" }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="bg-card shadow-sm border">
          <CardContent className="p-3 text-center">
            <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">{t('dashboard.balance')}</p>
            <p className="font-black text-sm">{virtualBalance.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="bg-card shadow-sm border">
          <CardContent className="p-3 text-center">
            <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">{t('dashboard.score')}</p>
            <p className="font-black text-sm text-secondary">{score}</p>
          </CardContent>
        </Card>
        <Card className="bg-card shadow-sm border">
          <CardContent className="p-3 text-center">
            <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">{t('dashboard.streak')}</p>
            <p className="font-black text-sm text-orange-500">{streak} 🔥</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold flex items-center gap-2"><Trophy className="w-4 h-4 text-accent" /> {t('dashboard.badges')}</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide px-1">
          <div className="bg-card border rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[80px] shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-amber-500/10" />
            <span className="text-2xl mb-1 drop-shadow-md">💰</span>
            <span className="text-[10px] font-bold">Saver</span>
          </div>
          <div className="bg-card border rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[80px] shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-500/10" />
            <span className="text-2xl mb-1 drop-shadow-md">🎯</span>
            <span className="text-[10px] font-bold">Goal Setter</span>
          </div>
          <div className="bg-card border rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[80px] shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-fuchsia-500/10" />
            <span className="text-2xl mb-1 drop-shadow-md">🎉</span>
            <span className="text-[10px] font-bold">First Win</span>
          </div>
          <div className="bg-muted border border-dashed rounded-2xl p-3 shrink-0 flex flex-col items-center justify-center min-w-[80px] opacity-50 grayscale">
            <LockKeyhole className="w-6 h-6 mb-1 text-muted-foreground" />
            <span className="text-[10px] font-bold">Locked</span>
          </div>
        </div>
      </div>

      <Card className="border-2 border-transparent bg-gradient-to-r from-blue-500/10 to-purple-500/10 relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 pointer-events-none" />
        <CardContent className="p-5 relative z-10">
          <div className="flex gap-3 mb-4">
            <div className="bg-white/50 dark:bg-black/50 p-3 rounded-xl h-fit backdrop-blur-sm shadow-sm">
              <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{t('dashboard.goal_label')}</p>
              <h3 className="font-bold text-lg leading-tight">{t('dashboard.goal_title')}</h3>
              <p className="text-sm font-bold mt-1">680 <span className="text-muted-foreground font-medium">/ 1,200 SAR</span></p>
            </div>
          </div>
          <div className="relative w-full h-3 bg-white/50 dark:bg-black/50 rounded-full overflow-hidden">
            <motion.div 
              className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: "57%" }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <motion.div 
              className="absolute top-0 bottom-0 left-0 bg-white/30"
              animate={{ x: ["0%", "100%"], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              style={{ width: "20%" }}
            />
          </div>
          <p className="text-xs text-right mt-2 font-bold text-blue-600 dark:text-blue-400">{t('dashboard.goal_pct')}</p>
        </CardContent>
      </Card>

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
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-900 to-violet-950/40 border border-white/[0.08] p-5">
        <div className="absolute -top-12 -end-12 w-40 h-40 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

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
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-900/60 border border-white/[0.08] p-5"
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
        <Button size="lg" className="w-full h-16 text-lg rounded-2xl shadow-[0_0_40px_rgba(139,92,246,0.3)] bg-gradient-to-r from-primary to-secondary hover:scale-[1.02] transition-transform group text-white border-0 relative overflow-hidden" data-testid="btn-start-challenge">
          <motion.div 
            className="absolute inset-0 bg-white/20"
            animate={{ opacity: [0, 0.2, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span className="relative z-10 flex items-center font-bold">
            {t('dashboard.cta')}
            <Play className="ms-2 w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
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
