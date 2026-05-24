import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { UnlockIcon, LineChart, BellRing, Target, Bot, Calendar, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Unlock() {
  const { setRealModeUnlocked } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRealModeUnlocked(true);
  }, [setRealModeUnlocked]);

  const features = [
    { icon: LineChart, text: "Spending Insights", color: "text-blue-500", bg: "bg-blue-500/10" },
    { icon: BellRing, text: "Smart Alerts", color: "text-amber-500", bg: "bg-amber-500/10" },
    { icon: Target, text: "Goal Tracking", color: "text-green-500", bg: "bg-green-500/10" },
    { icon: Bot, text: "AI Financial Coach", color: "text-violet-500", bg: "bg-violet-500/10" },
    { icon: Calendar, text: "Weekly Summary", color: "text-fuchsia-500", bg: "bg-fuchsia-500/10" },
    { icon: ShieldCheck, text: "Bank-Grade Security", color: "text-cyan-500", bg: "bg-cyan-500/10" },
  ];

  return (
    <div className="min-h-[100dvh] bg-zinc-950 text-white flex flex-col items-center justify-center p-6 text-center relative overflow-hidden pb-24">
      {/* Background Particles */}
      {mounted && Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/20"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            opacity: Math.random() * 0.5 + 0.1
          }}
          animate={{ 
            y: [null, Math.random() * window.innerHeight],
            opacity: [null, Math.random() * 0.8 + 0.2, Math.random() * 0.5 + 0.1]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Confetti Explosion on mount */}
      {mounted && Array.from({ length: 20 }).map((_, i) => {
        const colors = ['bg-violet-500', 'bg-fuchsia-500', 'bg-amber-500', 'bg-cyan-500'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        return (
          <motion.div
            key={`confetti-${i}`}
            className={`absolute w-3 h-3 rounded-full ${color} z-50`}
            initial={{ x: '50vw', y: '50vh', scale: 0 }}
            animate={{ 
              x: `calc(50vw + ${Math.random() * 400 - 200}px)`, 
              y: `calc(50vh + ${Math.random() * 400 - 200}px)`,
              scale: Math.random() * 1 + 0.5,
              opacity: [1, 1, 0]
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        );
      })}

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg aspect-square bg-amber-500/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md flex flex-col items-center pt-10"
      >
        <div className="relative mb-8">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-amber-500 rounded-full blur-2xl"
          />
          <motion.div 
            initial={{ rotateY: 90, scale: 0 }}
            animate={{ rotateY: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="relative w-24 h-24 bg-gradient-to-tr from-amber-600 to-yellow-300 rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(255,215,0,0.4)]"
          >
            <UnlockIcon className="w-10 h-10 text-amber-950" />
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-4"
        >
          <div className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest mb-3">
            Level 3 Achieved
          </div>
          <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-500 mb-4">
            Real Mode Unlocked
          </h1>
        </motion.div>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl font-bold text-white mb-3"
        >
          You've proven financial awareness. Ready for the real world?
        </motion.p>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-start gap-2 bg-white/5 border border-white/10 p-3 rounded-xl mb-8"
        >
          <ShieldCheck className="w-5 h-5 text-white/50 shrink-0 mt-0.5" />
          <p className="text-xs text-white/60 text-left leading-relaxed">
            FinQuest does NOT control your money. It only analyzes behavior and gives smart nudges.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 mb-10 text-left w-full">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="bg-white/5 border border-white/10 p-3 rounded-2xl flex flex-col gap-2"
            >
              <div className={`${f.bg} p-2 rounded-xl w-fit`}>
                <f.icon className={`w-4 h-4 ${f.color}`} />
              </div>
              <span className="font-bold text-xs text-white/90">{f.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="w-full space-y-3"
        >
          <Link href="/insights">
            <Button size="lg" className="w-full h-16 text-lg font-bold rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-black hover:opacity-90 shadow-xl shadow-amber-500/20 border-0" data-testid="btn-explore-real-mode">
              Explore Real Mode →
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full h-14 text-white/60 hover:text-white hover:bg-white/10 rounded-2xl font-bold" data-testid="btn-continue-training">
              Continue Training
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
