import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, PiggyBank, Coins } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import namaaMark from '@/assets/namaa-mark.png';

export default function Splash() {
  const { lang } = useLang();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col min-h-[100dvh] text-[#071E2F] bg-app relative"
    >
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 text-center">
        {/* Logo */}
        <motion.div
          initial={{ y: -20, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="mb-6"
        >
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-[24px] bg-gradient-primary opacity-25 blur-2xl scale-110 pointer-events-none" />
            <img src={namaaMark} alt="NAMAA" className="relative w-20 h-20 object-contain" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-8">
          <h1 className="font-display-ar text-2xl font-black tracking-tight">{lang === 'ar' ? 'نماء' : 'NAMAA'}</h1>
          <p className="text-xs font-semibold text-[#071E2F]/50 mt-1">
            {lang === 'ar' ? 'ذكاء مالي.. ينمو معك' : 'Financial intelligence that grows with you'}
          </p>
        </motion.div>

        {/* Illustration — plant of growing savings */}
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 20 }}
          className="relative w-56 h-56 mb-10 flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-10 blur-3xl" />
          <div className="relative glass-card-strong w-48 h-48 rounded-[36px] bg-white flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="text-6xl"
            >
              🌱
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="absolute -bottom-3 -start-3 w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center shadow-md"
            >
              <Coins className="w-6 h-6 text-white" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -top-3 -end-3 w-12 h-12 rounded-2xl bg-gradient-ai flex items-center justify-center shadow-md"
            >
              <TrendingUp className="w-5 h-5 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-2 end-2 w-10 h-10 rounded-xl bg-white shadow-md border border-[#071E2F]/5 flex items-center justify-center"
            >
              <PiggyBank className="w-5 h-5 text-[#F7B1A3]" />
            </motion.div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, type: 'spring', stiffness: 220, damping: 20 }}
          className="font-display-ar text-3xl font-black leading-tight tracking-tight mb-3 max-w-xs"
        >
          {lang === 'ar' ? (
            <>
              ابدأ عادة اليوم<span className="text-gradient-primary">...</span>
              <br />
              واصنع <span className="text-gradient-primary">استقرار الغد</span>.
            </>
          ) : (
            <>
              Start a habit today<span className="text-gradient-primary">...</span>
              <br />
              build <span className="text-gradient-primary">tomorrow's stability</span>.
            </>
          )}
        </motion.h1>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-xs mt-8"
        >
          <Link href="/quiz" className="block">
            <Button
              size="lg"
              data-testid="button-start-journey"
              className="w-full h-14 text-base font-bold rounded-2xl bg-gradient-primary hover:opacity-90 text-white border-0 cta-glow transition-all active:scale-[0.98] shadow-md"
            >
              {lang === 'ar' ? 'ابدأ رحلتي' : 'Start my journey'}
              <ArrowRight className={`w-5 h-5 ${lang === 'ar' ? 'me-2 rotate-180' : 'ms-2'}`} />
            </Button>
          </Link>
          <Link href="/login" className="block mt-4 text-sm font-semibold text-[#071E2F]/50 hover:text-[#071E2F]/80 transition-colors">
            {lang === 'ar' ? 'عندك حساب؟ سجّل الدخول' : 'Already have an account? Log in'}
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
