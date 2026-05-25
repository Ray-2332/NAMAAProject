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
          <div className="relative w-20 h-20">
            {/* Glow ring */}
            <motion.div
              animate={{ scale: [1, 1.18, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-600 blur-xl"
            />
            {/* Icon box */}
            <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-500 via-violet-600 to-fuchsia-600 flex items-center justify-center shadow-[0_8px_32px_rgba(139,92,246,0.55)] overflow-hidden">
              {/* Sheen */}
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-3xl pointer-events-none" />
              {/* Custom FQ mark */}
              <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
                {/* Coin ring */}
                <circle cx="23" cy="27" r="12" stroke="white" strokeWidth="2.2" strokeOpacity="0.35" fill="none"/>
                {/* Upward arrow shaft */}
                <line x1="23" y1="31" x2="23" y2="10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                {/* Arrow head */}
                <path d="M16 17L23 10L30 17" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                {/* Coin center dot */}
                <circle cx="23" cy="27" r="3.5" fill="white" fillOpacity="0.25"/>
                {/* Sparkle — top right */}
                <path d="M36 6 L37 9.2 L40.2 10.2 L37 11.2 L36 14.4 L35 11.2 L31.8 10.2 L35 9.2 Z" fill="white" fillOpacity="0.85"/>
                {/* Tiny dot accents */}
                <circle cx="9" cy="13" r="1.4" fill="white" fillOpacity="0.4"/>
                <circle cx="40" cy="20" r="1" fill="white" fillOpacity="0.35"/>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 20 }}
          className="mb-5"
        >
          <h1 className="font-display-ar text-4xl font-black leading-tight tracking-tight text-white">
            {t('home.line1')}
          </h1>
          <h1 className="font-display-ar text-4xl font-black leading-tight tracking-tight text-violet-400">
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
