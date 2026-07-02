import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { UnlockIcon, LineChart, BellRing, Target, Bot, Calendar, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n-context';

export default function Unlock() {
  const { t } = useLang();
  const { setRealModeUnlocked } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRealModeUnlocked(true);
  }, [setRealModeUnlocked]);

  const features = [
    { icon: LineChart, text: t('unlock.f1'), color: "text-[#69C6F2]", bg: "bg-[#69C6F2]/10" },
    { icon: BellRing, text: t('unlock.f2'), color: "text-amber-500", bg: "bg-amber-100" },
    { icon: Target, text: t('unlock.f3'), color: "text-teal-500", bg: "bg-teal-100" },
    { icon: Bot, text: t('unlock.f4'), color: "text-[#A88BE8]", bg: "bg-[#A88BE8]/10" },
    { icon: Calendar, text: t('unlock.f5'), color: "text-[#0D2A40]", bg: "bg-[#0D2A40]/10" },
    { icon: ShieldCheck, text: t('unlock.f6'), color: "text-[#F8C6C4]", bg: "bg-[#F8C6C4]/10" },
  ];

  return (
    <div className="min-h-[100dvh] text-[#071E2F] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden pb-24 bg-[#F7F9FC]">
      {/* Confetti */}
      {mounted && Array.from({ length: 18 }).map((_, i) => {
        const colors = ['bg-[#A88BE8]', 'bg-[#F8C6C4]', 'bg-amber-400', 'bg-[#69C6F2]'];
        const color = colors[i % colors.length];
        return (
          <motion.div
            key={`confetti-${i}`}
            className={`absolute w-2 h-2 rounded-full ${color} z-30`}
            initial={{ x: '50vw', y: '50vh', scale: 0 }}
            animate={{
              x: `calc(50vw + ${(Math.random() - 0.5) * 360}px)`,
              y: `calc(50vh + ${(Math.random() - 0.5) * 480}px)`,
              scale: Math.random() * 0.8 + 0.4,
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />
        );
      })}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md flex flex-col items-center pt-6"
      >
        {/* Hero icon */}
        <div className="relative mb-7">
          <motion.div
            initial={{ rotateY: 90, scale: 0 }}
            animate={{ rotateY: 0, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
            className="relative w-20 h-20 bg-gradient-ai rounded-[22px] flex items-center justify-center shadow-lg"
          >
            <UnlockIcon className="w-9 h-9 text-white" strokeWidth={2.25} />
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-4"
        >
          <div className="inline-block bg-white shadow-sm border border-[#071E2F]/5 text-[#A88BE8] text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-[0.2em] mb-4">
            {t('unlock.badge')}
          </div>
          <h1 className="text-3xl font-bold text-[#071E2F] mb-3 tracking-tight">
            {t('unlock.title')}
          </h1>
        </motion.div>

        <motion.p
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[15px] font-medium text-[#071E2F]/70 mb-5 max-w-sm leading-relaxed"
        >
          {t('unlock.message')}
        </motion.p>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-start gap-2.5 bg-white border border-[#071E2F]/5 p-3 rounded-2xl mb-8 shadow-sm w-full max-w-sm"
        >
          <ShieldCheck className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" strokeWidth={2.25} />
          <p className="text-[12px] text-[#071E2F]/60 text-start leading-relaxed font-medium">
            {t('unlock.trust')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-2.5 mb-8 text-start w-full max-w-sm">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.06 }}
              className="bg-white border border-[#071E2F]/5 shadow-sm p-3 rounded-2xl flex flex-col gap-2"
            >
              <div className={`${f.bg} p-1.5 rounded-lg w-fit`}>
                <f.icon className={`w-3.5 h-3.5 ${f.color}`} strokeWidth={2.25} />
              </div>
              <span className="font-semibold text-[12px] text-[#071E2F]/90 leading-tight">{f.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="w-full space-y-3 max-w-sm"
        >
          <Link href="/insights">
            <Button size="lg" className="w-full h-14 text-base font-bold rounded-2xl bg-gradient-primary hover:opacity-90 text-white shadow-md border-0 cta-glow active:scale-[0.98] transition-all" data-testid="btn-explore-real-mode">
              {t('unlock.cta')}
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full h-12 text-[#071E2F]/50 hover:text-[#071E2F] hover:bg-[#071E2F]/5 rounded-2xl font-semibold text-sm" data-testid="btn-continue-training">
              {t('unlock.skip')}
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
