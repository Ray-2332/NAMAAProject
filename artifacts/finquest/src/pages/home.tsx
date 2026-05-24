import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Zap, LockOpen } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export default function Home() {
  const { t } = useLang();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col min-h-[100dvh] bg-zinc-950 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <motion.div 
          animate={{ x: [-20, 20, -20], y: [-20, 20, -20] }} 
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-violet-600/30 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ x: [20, -20, 20], y: [20, -20, 20] }} 
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/30 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ x: [-30, 30, -30], y: [30, -30, 30] }} 
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-cyan-600/20 rounded-full blur-[80px]" 
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 space-y-2"
        >
          <p className="text-sm font-medium text-white/60 tracking-wider uppercase">{t('home.hook1')}</p>
          <h2 className="text-3xl font-bold text-white">{t('home.hook2')}</h2>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="text-6xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400"
        >
          {t('home.headline')}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-white/70 mb-10 max-w-sm"
        >
          {t('home.sub')}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="w-full max-w-xs mb-10 relative"
        >
          <motion.div 
            animate={{ opacity: [0.5, 0.8, 0.5] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 blur-xl opacity-50 rounded-full"
          />
          <Link href="/dashboard" className="block relative">
            <Button size="lg" className="w-full text-lg h-16 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold hover:scale-[1.02] transition-transform border-0" data-testid="button-start-journey">
              {t('home.cta')} <ArrowRight className="ms-2 w-5 h-5" />
            </Button>
          </Link>
          <p className="text-xs text-white/30 font-bold mt-3">{t('home.microcopy')}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex gap-3 overflow-x-auto w-full pb-4 scrollbar-hide px-4 mask-edges"
        >
          <div className="flex-none bg-white/5 border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-violet-400" /> <span className="text-sm font-medium">{t('home.pill1')}</span>
          </div>
          <div className="flex-none bg-white/5 border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm">
            <Zap className="w-4 h-4 text-fuchsia-400" /> <span className="text-sm font-medium">{t('home.pill2')}</span>
          </div>
          <div className="flex-none bg-white/5 border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm">
            <LockOpen className="w-4 h-4 text-cyan-400" /> <span className="text-sm font-medium">{t('home.pill3')}</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-12 grid grid-cols-3 gap-4 w-full bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10"
        >
          <div className="text-center">
            <p className="text-xl font-black text-white">{t('home.stat1')}</p>
            <p className="text-[10px] text-white/60 uppercase font-bold tracking-wider mt-1">Students</p>
          </div>
          <div className="text-center border-x border-white/10">
            <p className="text-xl font-black text-white">{t('home.stat2')}</p>
            <p className="text-[10px] text-white/60 uppercase font-bold tracking-wider mt-1">Improved</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-black text-white">{t('home.stat3')}</p>
            <p className="text-[10px] text-white/60 uppercase font-bold tracking-wider mt-1">Rating</p>
          </div>
        </motion.div>
        
        <div className="mt-8">
          <Link href="/banks" className="text-sm text-white/50 hover:text-white transition-colors underline underline-offset-4">
            {t('home.banks_link')}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
