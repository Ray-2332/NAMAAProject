import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, User, TrendingUp } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import namaaMark from '@/assets/namaa-mark.png';

const features = [
  { icon: ShieldCheck, color: 'text-primary', bg: 'bg-primary/10', titleKey: 'home.feat1_title', descKey: 'home.feat1_desc' },
  { icon: User,        color: 'text-secondary', bg: 'bg-secondary/10', titleKey: 'home.feat2_title', descKey: 'home.feat2_desc' },
  { icon: TrendingUp,  color: 'text-amber-400', bg: 'bg-amber-400/10', titleKey: 'home.feat3_title', descKey: 'home.feat3_desc' },
];

export default function Home() {
  const { t } = useLang();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col min-h-[100dvh] text-white relative"
    >
      <div className="flex-1 flex flex-col items-center justify-start px-6 pt-16 pb-8 text-center">

        {/* Logo icon */}
        <motion.div
          initial={{ y: -20, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="mb-8"
        >
          <div className="relative w-24 h-24">
            {/* Soft brand glow behind the official mark */}
            <div className="absolute inset-0 rounded-[28px] bg-primary/25 blur-2xl scale-110 pointer-events-none" />
            <img
              src={namaaMark}
              alt="NAMAA"
              className="relative w-24 h-24 object-contain drop-shadow-[0_10px_30px_hsla(15,95%,65%,0.35)]"
            />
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
          <h1 className="font-display-ar text-4xl font-black leading-tight tracking-tight text-primary">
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
              className="w-full h-14 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground border-0 cta-glow transition-all active:scale-[0.98]"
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
                className="flex items-start gap-4 bg-white/[0.02] border border-white/[0.05] rounded-2xl px-5 py-4 text-start backdrop-blur-sm shadow-sm"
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
