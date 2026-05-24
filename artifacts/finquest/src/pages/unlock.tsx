import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { UnlockIcon, LineChart, BellRing, Target, Bot, Calendar } from 'lucide-react';
import { useEffect } from 'react';

export default function Unlock() {
  const { setRealModeUnlocked } = useAppStore();

  useEffect(() => {
    setRealModeUnlocked(true);
  }, [setRealModeUnlocked]);

  const features = [
    { icon: LineChart, text: "Spending Insights", color: "text-blue-500", bg: "bg-blue-500/10" },
    { icon: BellRing, text: "Smart Alerts", color: "text-amber-500", bg: "bg-amber-500/10" },
    { icon: Target, text: "Goal Tracking", color: "text-green-500", bg: "bg-green-500/10" },
    { icon: Bot, text: "AI Financial Coach", color: "text-primary", bg: "bg-primary/10" },
    { icon: Calendar, text: "Weekly Summary", color: "text-secondary", bg: "bg-secondary/10" },
  ];

  return (
    <div className="min-h-[100dvh] bg-foreground text-background flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg aspect-square bg-primary/30 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="relative z-10 w-full max-w-sm"
      >
        <motion.div 
          animate={{ rotateY: 360 }}
          transition={{ duration: 2, ease: "easeInOut", repeatDelay: 5, repeat: Infinity }}
          className="w-24 h-24 mx-auto bg-gradient-to-tr from-accent to-yellow-300 rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(255,215,0,0.5)] mb-8"
        >
          <UnlockIcon className="w-12 h-12 text-black" />
        </motion.div>

        <h1 className="text-4xl font-black mb-4">Real Mode Unlocked!</h1>
        <p className="text-background/70 mb-8 leading-relaxed">
          You reached Level 3! Now you can optionally connect your bank account to track real spending. 
          <strong className="text-background block mt-2">FinQuest will NOT control your money — it only analyzes patterns and gives smart nudges.</strong>
        </p>

        <div className="grid gap-3 mb-10 text-left">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="bg-background/10 backdrop-blur-md border border-background/20 p-4 rounded-2xl flex items-center gap-4"
            >
              <div className={`${f.bg} p-2 rounded-xl`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <span className="font-bold text-background">{f.text}</span>
            </motion.div>
          ))}
        </div>

        <div className="space-y-4">
          <Link href="/insights">
            <Button size="lg" className="w-full h-14 text-lg rounded-2xl bg-white text-black hover:bg-white/90 shadow-xl shadow-white/20" data-testid="btn-explore-real-mode">
              Explore Real Mode
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full text-background/70 hover:text-background hover:bg-white/10" data-testid="btn-continue-training">
              Continue Training
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
