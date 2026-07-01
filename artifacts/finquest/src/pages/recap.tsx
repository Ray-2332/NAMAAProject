import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { ArrowRight, Share2, Flame, Award, Zap } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';

export default function Recap() {
  const { t, lang } = useLang();
  const [section, setSection] = useState(0);
  const { score, level } = useAppStore();
  const totalSections = 5;

  const nextSection = () => {
    if (section < totalSections - 1) setSection(s => s + 1);
  };

  const sections = [
    // Section 1: Overview
    <motion.div key="s1" className="h-full flex flex-col justify-center px-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="text-center mb-10">
        <p className="text-xs font-black text-primary uppercase tracking-[0.3em] mb-4">{t('recap.label')}</p>
        <h2 className="text-4xl font-black text-white leading-tight">{t('recap.s1_title')}</h2>
      </div>
      <div className="grid gap-4">
        {[
          { icon: "💪", text: t('recap.s1_stat1') },
          { icon: "🔥", text: t('recap.s1_stat2') },
          { icon: "📅", text: t('recap.s1_stat3') },
          { icon: "😭", text: t('recap.s1_stat4') }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.15 + 0.3 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-4"
          >
            <span className="text-3xl">{item.icon}</span>
            <span className="font-bold text-white text-lg">{item.text}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>,

    // Section 2: Category
    <motion.div key="s2" className="h-full flex flex-col justify-center px-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <p className="text-sm font-black text-secondary uppercase tracking-widest mb-6">{t('recap.s2_label')}</p>
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
        className="text-8xl mb-6 drop-shadow-2xl"
      >
        🍔
      </motion.div>
      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-5xl font-black text-white mb-4"
      >
        {t('recap.s2_title')}
      </motion.h2>
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-2xl font-bold text-secondary mb-2"
      >
        {t('recap.s2_amount').split('·')[0]}
      </motion.p>
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-lg font-medium text-white/70 mb-10"
      >
        {t('recap.s2_amount').split('·')[1]}
      </motion.p>
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-amber-500/20 border border-amber-500/30 text-amber-300 px-4 py-2 rounded-xl inline-block mx-auto font-bold"
      >
        {t('recap.s2_change')}
      </motion.div>
    </motion.div>,

    // Section 3: Win
    <motion.div key="s3" className="h-full flex flex-col justify-center px-6 text-center relative" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Fake Confetti */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`conf-${i}`}
          className="absolute w-3 h-3 rounded-sm bg-chart-4 z-0"
          initial={{ x: '50%', y: '50%', scale: 0 }}
          animate={{ 
            x: `${Math.random() * 100}%`, 
            y: `${Math.random() * 100}%`,
            scale: 1,
            rotate: Math.random() * 360,
            opacity: [1, 0]
          }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
      ))}
      <div className="relative z-10">
        <p className="text-sm font-black text-chart-4 uppercase tracking-widest mb-6">{t('recap.s3_label')}</p>
        <h2 className="text-4xl font-black text-white leading-tight mb-8">
          {t('recap.s3_title')}
        </h2>
        
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl mb-8">
          <p className="text-lg font-bold text-white mb-2">Phone Goal 📱</p>
          <div className="w-full h-4 bg-black/40 rounded-full overflow-hidden mb-2 relative">
            <motion.div 
              className="absolute top-0 bottom-0 left-0 bg-chart-4"
              initial={{ width: 0 }}
              animate={{ width: "57%" }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          </div>
          <p className="text-sm font-bold text-chart-4">Now 57% there!</p>
        </div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
          className="italic text-2xl font-bold text-white/80 font-serif"
        >
          {t('recap.s3_quote')}
        </motion.div>
      </div>
    </motion.div>,

    // Section 4: Score
    <motion.div key="s4" className="h-full flex flex-col justify-center px-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <p className="text-sm font-black text-amber-400 uppercase tracking-widest mb-10">{t('recap.s4_label')}</p>
      
      <div className="relative w-64 h-64 mx-auto mb-10">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <motion.circle 
            cx="50" cy="50" r="45" fill="none" stroke="hsl(var(--chart-3))" strokeWidth="8"
            strokeDasharray="283"
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: 283 - (283 * (score/1000)) }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-black text-white">{score}</span>
          <span className="text-sm font-bold text-amber-300 uppercase tracking-wider mt-1">Score</span>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl space-y-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <span className="font-bold text-white/70">Ranking</span>
          <span className="font-black text-white flex items-center gap-1"><Flame className="w-4 h-4 text-amber-400"/> {t('recap.s4_rank')}</span>
        </div>
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <span className="font-bold text-white/70">Level</span>
          <span className="font-black text-white flex items-center gap-1"><Zap className="w-4 h-4 text-amber-400"/> Lv {level}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-bold text-white/70">Badges Earned</span>
          <span className="font-black text-white flex items-center gap-1"><Award className="w-4 h-4 text-amber-400"/> 3</span>
        </div>
      </div>
    </motion.div>,

    // Section 5: Share
    <motion.div key="s5" className="h-full flex flex-col justify-center px-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <h2 className="text-5xl font-black text-white leading-tight mb-10">
        {t('recap.s5_title')} <br/><span className="text-6xl">🔥</span>
      </h2>
      
      <div className="glass-card-strong p-6 rounded-3xl mb-10 relative overflow-hidden text-start">
        <div className="absolute -top-6 -end-6 opacity-20"><Flame className="w-28 h-28 text-primary"/></div>
        <p className="text-white/40 font-semibold uppercase tracking-[0.15em] text-[10px] mb-4">{lang === 'ar' ? 'نماء الأسبوعي' : 'NAMAA Weekly'}</p>
        <p className="text-4xl font-bold text-white mb-2 tabular-nums">{score} <span className="text-lg text-white/40 font-medium">Score</span></p>
        <p className="text-sm font-medium text-white/70 mb-5 leading-snug">{t('recap.s5_sub')}</p>
        <div className="flex gap-2 flex-wrap">
          <span className="bg-teal-500/[0.08] border border-teal-500/20 text-teal-400 px-2.5 py-1 rounded-full text-[11px] font-semibold">💰 320 Saved</span>
          <span className="bg-primary/[0.08] border border-primary/20 text-primary px-2.5 py-1 rounded-full text-[11px] font-semibold">🎯 Goal 57%</span>
        </div>
      </div>

      <div className="space-y-3 w-full">
        <Button size="lg" className="w-full h-14 rounded-2xl text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground border-0 cta-glow active:scale-[0.98] transition-all" onClick={() => {}}>
          <Share2 className="me-2 w-4 h-4" /> {t('recap.share')}
        </Button>
        <Link href="/dashboard">
          <Button variant="ghost" className="w-full h-12 rounded-2xl font-semibold text-sm text-white/50 hover:text-white hover:bg-white/[0.04]">
            {t('recap.dashboard')} <ArrowRight className="ms-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </motion.div>
  ];

  return (
    <div className="fixed inset-0 z-50 bg-app flex flex-col touch-none">
      {/* Dynamic ambient background — soft, refined */}
      <motion.div
        className="absolute inset-0 opacity-25 transition-colors duration-1000 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${
            section === 0 ? 'hsl(var(--primary))' :
            section === 1 ? 'hsl(var(--secondary))' :
            section === 2 ? 'hsl(var(--chart-4))' :
            section === 3 ? 'hsl(var(--chart-3))' :
            'hsl(var(--primary))'
          } 0%, transparent 65%)`
        }}
      />

      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-2 z-10">
        {sections.map((_, i) => (
          <div key={i} className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden">
            {i <= section && (
              <motion.div 
                className="h-full bg-white rounded-full"
                initial={{ width: i < section ? "100%" : "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: i === section ? 5 : 0, ease: "linear" }}
                onAnimationComplete={() => {
                  if (i === section && section < totalSections - 1) nextSection();
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 relative z-10" onClick={nextSection}>
        <AnimatePresence mode="wait">
          {sections[section]}
        </AnimatePresence>
      </div>

      {/* Navigation Indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-10 pointer-events-none">
        {sections.map((_, i) => (
          <div 
            key={i} 
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === section ? 'bg-white scale-125' : 'bg-white/30'}`} 
          />
        ))}
      </div>
    </div>
  );
}
