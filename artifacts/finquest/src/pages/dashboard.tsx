import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/store';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Trophy, Target, Star, LockKeyhole, Play } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLang } from '@/lib/i18n';

export default function Dashboard() {
  const { t } = useLang();
  const { virtualBalance, level, xp, score, streak, personality, xpGained, setXpGained } = useAppStore();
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
