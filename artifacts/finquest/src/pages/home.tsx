import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, User, TrendingUp } from 'lucide-react';
import { useLang } from '@/lib/i18n';

const features = [
  { icon: ShieldCheck, color: 'text-violet-400', bg: 'bg-violet-500/10', titleKey: 'home.feat1_title', descKey: 'home.feat1_desc' },
  { icon: User,        color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10', titleKey: 'home.feat2_title', descKey: 'home.feat2_desc' },
  { icon: TrendingUp,  color: 'text-cyan-400',    bg: 'bg-cyan-500/10',    titleKey: 'home.feat3_title', descKey: 'home.feat3_desc' },
];

export default function Home() {
  const { t } = useLang();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col min-h-[100dvh] bg-zinc-950 text-white relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-15%] left-[-15%] w-[55%] h-[55%] bg-violet-700/25 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-fuchsia-700/20 rounded-full blur-[100px]" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-start px-6 pt-16 pb-8 text-center">

        {/* Logo icon */}
        <motion.div
          initial={{ y: -20, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="mb-8"
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-[0_0_40px_rgba(139,92,246,0.5)]">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M20 6L23.5 16.5H34.5L26 23L29.5 33.5L20 27L10.5 33.5L14 23L5.5 16.5H16.5L20 6Z" fill="white" opacity="0.9"/>
              <circle cx="30" cy="10" r="3" fill="white" opacity="0.7"/>
            </svg>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 20 }}
          className="mb-5"
        >
          <h1 className="text-4xl font-black leading-tight tracking-tight text-white">
            {t('home.line1')}
          </h1>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-violet-400">
            {t('home.line2')}
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-base text-white/60 leading-relaxed mb-10 max-w-xs"
        >
          {t('home.sub')}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="w-full mb-10"
        >
          <Link href="/quiz" className="block">
            <Button
              size="lg"
              data-testid="button-start-journey"
              className="w-full h-14 text-lg font-bold rounded-full bg-violet-600 hover:bg-violet-500 text-white border-0 shadow-[0_4px_24px_rgba(139,92,246,0.45)] transition-all active:scale-95"
            >
              {t('home.cta')} <ArrowRight className="ms-2 w-5 h-5" />
            </Button>
          </Link>
          <p className="text-xs text-white/25 font-medium mt-3">{t('home.microcopy')}</p>
        </motion.div>

        {/* Feature cards */}
        <div className="w-full flex flex-col gap-3">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={i}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.55 + i * 0.1, type: 'spring', stiffness: 200, damping: 20 }}
                className="flex items-start gap-4 bg-white/[0.04] border border-white/[0.07] rounded-2xl px-5 py-4 text-start backdrop-blur-sm"
              >
                <div className={`${feat.bg} p-2.5 rounded-xl shrink-0 mt-0.5`}>
                  <Icon className={`w-5 h-5 ${feat.color}`} />
                </div>
                <div>
                  <p className="font-bold text-white text-sm mb-0.5">{t(feat.titleKey)}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{t(feat.descKey)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Banks link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <Link href="/banks" className="text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-4">
            {t('home.banks_link')}
          </Link>
        </motion.div>

      </div>
    </motion.div>
  );
}
