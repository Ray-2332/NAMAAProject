import { AnimatePresence, motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, Target, Search, X, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import { useLang } from '@/lib/i18n-context';

export default function Insights() {
  const { t } = useLang();

  const data = [
    { name: t('insights.food'), value: 780, color: 'hsl(var(--chart-1))', icon: '🍔', pct: 33 },
    { name: t('insights.shopping'), value: 540, color: 'hsl(var(--chart-2))', icon: '🛍️', pct: 23 },
    { name: t('insights.subs'), value: 320, color: 'hsl(var(--chart-3))', icon: '📱', pct: 14 },
    { name: t('insights.transport'), value: 280, color: 'hsl(var(--chart-4))', icon: '🚗', pct: 12 },
    { name: t('insights.other'), value: 420, color: 'hsl(var(--chart-5))', icon: '✨', pct: 18 },
  ];

  const [nudges, setNudges] = useState([
    { id: 1, type: 'warning', icon: AlertCircle, text: t('insights.nudge1') },
    { id: 2, type: 'success', icon: Target, text: t('insights.nudge2') },
    { id: 3, type: 'info', icon: Search, text: t('insights.nudge3') }
  ]);

  const dismissNudge = (id: number) => {
    setNudges(nudges.filter(n => n.id !== id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-10 pb-24 space-y-8 bg-[#F7F9FC] text-[#071E2F] min-h-[100dvh]"
    >
      <div className="text-center mb-6">
        <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-[0.2em] mb-2">{t('insights.this_month')}</p>
        <h1 className="text-5xl font-bold text-[#071E2F] mb-3 tabular-nums tracking-tight">
          2,340 <span className="text-xl text-[#071E2F]/50 font-medium">SAR</span>
        </h1>
        <div className="inline-flex items-center gap-1 text-red-600 bg-red-100 border border-red-200 px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-sm">
          <TrendingUp className="w-3 h-3" /> {t('insights.vs_last')}
        </div>
      </div>

      <div className="h-[250px] w-full relative mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={72}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
              cornerRadius={3}
              isAnimationActive={true}
              animationBegin={0}
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-widest mb-0.5">{t('insights.total')}</p>
            <span className="text-2xl font-bold text-[#071E2F] tabular-nums">2.3k</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-8">
        {data.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.06 }}
            className="glass-card rounded-2xl p-3.5"
          >
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2.5">
                <span className="text-base">{item.icon}</span>
                <span className="font-semibold text-sm text-[#071E2F]">{item.name}</span>
              </div>
              <div className="text-end">
                <span className="font-semibold text-sm text-[#071E2F] tabular-nums">{item.value}</span>
                <span className="text-[11px] text-[#071E2F]/50 ms-1.5 tabular-nums">{item.pct}%</span>
              </div>
            </div>
            <div className="w-full h-1 bg-[#071E2F]/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{ width: 0 }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: 1, delay: 0.4 + i * 0.08 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card-strong rounded-3xl p-5 mb-8 bg-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-[10px] font-semibold text-[#071E2F]/50 uppercase tracking-[0.15em] mb-1">{t('insights.goal_label')}</p>
            <h3 className="font-bold text-base text-[#071E2F]">{t('insights.goal_title')}</h3>
          </div>
          <div className="text-end">
            <span className="font-bold text-base text-[#A88BE8] tabular-nums">680</span>
            <span className="text-xs text-[#071E2F]/50 tabular-nums"> / 1,200</span>
          </div>
        </div>
        <Progress value={57} className="h-1.5 mb-2 bg-[#071E2F]/5 [&>div]:bg-gradient-primary" />
        <p className="text-[11px] text-end font-medium text-[#071E2F]/60">{t('insights.goal_remaining')}</p>
      </div>

      <div className="space-y-3">
        <h2 className="font-semibold text-[11px] text-[#071E2F]/50 uppercase tracking-[0.15em] mb-3">{t('insights.nudges_title')}</h2>
        <AnimatePresence>
          {nudges.map((nudge, i) => (
            <motion.div
              key={nudge.id}
              layout
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -30 }}
              transition={{ delay: i * 0.06, type: "spring", damping: 20 }}
              className="glass-card rounded-2xl p-3.5 flex gap-3 items-center bg-white"
            >
              <div className={`p-2.5 rounded-xl shrink-0 ${
                nudge.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                nudge.type === 'success' ? 'bg-teal-100 text-teal-600' :
                'bg-[#69C6F2]/20 text-[#69C6F2]'
              }`}>
                <nudge.icon className="w-4 h-4" strokeWidth={2.25} />
              </div>
              <p className="text-[13px] font-medium text-[#071E2F]/90 flex-1 leading-snug">{nudge.text}</p>
              <button
                onClick={() => dismissNudge(nudge.id)}
                className="p-1.5 text-[#071E2F]/30 hover:text-[#071E2F]/70 hover:bg-[#071E2F]/5 rounded-full transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {nudges.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm font-medium text-[#071E2F]/50 py-8"
          >
            {t('insights.all_done')}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
