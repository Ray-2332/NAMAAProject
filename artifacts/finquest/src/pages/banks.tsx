import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Building2, TrendingUp, Users, BookOpen, Sparkles, LineChart } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import alinmaLogo from '@/assets/alinma-bank.png';
import namaaMark from '@/assets/namaa-mark.png';

export default function Banks() {
  const { t, lang } = useLang();

  const props = [
    { icon: TrendingUp, title: t('banks.p1_title'), desc: t('banks.p1_desc') },
    { icon: Users, title: t('banks.p2_title'), desc: t('banks.p2_desc') },
    { icon: BookOpen, title: t('banks.p3_title'), desc: t('banks.p3_desc') },
    { icon: Sparkles, title: t('banks.p4_title'), desc: t('banks.p4_desc') },
    { icon: LineChart, title: t('banks.p5_title'), desc: t('banks.p5_desc') },
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-16 pb-24 space-y-10 text-white min-h-[100dvh] relative"
    >
      <div className="text-center space-y-5 relative z-10">
        <div className="inline-block glass-card px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.2em] uppercase text-primary">
          {t('banks.badge')}
        </div>
        <h1 className="text-4xl font-bold tracking-tight leading-[1.1] text-white">
          {t('banks.title')} <br />
          <span className="text-primary">{lang === 'ar' ? 'نماء' : 'NAMAA'}</span>
        </h1>
        <p className="text-white/55 max-w-sm mx-auto text-[15px] leading-relaxed font-medium">
          {t('banks.sub')}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 relative z-10">
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-xl font-bold text-primary mb-1 tabular-nums">+15</p>
          <p className="text-[10px] font-semibold text-white/45 uppercase tracking-wider">{t('banks.age')}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-xl font-bold text-secondary mb-1 tabular-nums">3x</p>
          <p className="text-[10px] font-semibold text-white/45 uppercase tracking-wider">{t('banks.engage')}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 text-center">
          <p className="text-xl font-bold text-chart-4 mb-1 tabular-nums">67%</p>
          <p className="text-[10px] font-semibold text-white/45 uppercase tracking-wider">{t('banks.improved')}</p>
        </div>
      </div>

      <div className="grid gap-2.5 relative z-10">
        {props.map((prop, i) => (
          <motion.div
            key={i}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.06 }}
            className="glass-card rounded-2xl p-4 flex gap-3 items-start hover:bg-white/[0.05] transition-colors"
          >
            <div className="text-white/25 font-bold text-sm tabular-nums shrink-0 w-6 pt-1">0{i+1}</div>
            <div className="bg-primary/10 p-2.5 rounded-xl text-primary shrink-0 border border-primary/15">
              <prop.icon className="w-4 h-4" strokeWidth={2.25} />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-[15px] mb-1 text-white leading-tight">{prop.title}</h3>
              <p className="text-[13px] text-white/55 leading-relaxed font-medium">{prop.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="py-4 relative z-10">
        <h3 className="text-center font-semibold uppercase text-[10px] tracking-[0.2em] text-white/40 mb-5">{t('banks.wl')}</h3>
        {lang === 'ar' ? (
          <div className="relative mx-auto w-80 glass-card rounded-2xl overflow-hidden py-5 px-6 flex items-center justify-center gap-5 bg-white/5 backdrop-blur-xl border border-white/10">
            <img src={alinmaLogo} alt="مصرف الإنماء" className="h-14 w-auto bg-white rounded-xl px-3 py-2 object-contain" />
            <span className="text-white/25 text-2xl font-light">×</span>
            <div className="flex flex-col items-center leading-none gap-1.5">
              <img src={namaaMark} alt="نماء" className="h-12 w-12 object-contain" />
              <span className="text-[10px] font-semibold text-white/40 tracking-[0.3em]">NAMAA</span>
            </div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-12"
              animate={{ x: ['-200%', '200%'] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.2 }}
            />
          </div>
        ) : (
          <div className="relative mx-auto w-64 h-20 glass-card rounded-2xl flex items-center justify-center overflow-hidden">
            <Building2 className="w-6 h-6 text-white/70 me-2" />
            <span className="font-bold text-base text-white tracking-wide">{t('banks.wl_placeholder')}</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-12"
              animate={{ x: ['-200%', '200%'] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.2 }}
            />
          </div>
        )}
      </div>

      <div className="relative z-10">
        <Button size="lg" className="w-full h-14 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground border-0 cta-glow active:scale-[0.98] transition-all">
          {t('banks.cta')}
        </Button>
        <p className="text-center text-[11px] font-semibold text-white/40 mt-4 tracking-[0.15em]">
          {t('banks.disclaimer')}
        </p>
      </div>
    </motion.div>
  );
}
