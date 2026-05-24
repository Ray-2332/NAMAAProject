import { AnimatePresence, motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, Target, Search, X, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import { useLang } from '@/lib/i18n';

export default function Insights() {
  const { t } = useLang();

  const data = [
    { name: t('insights.food'), value: 780, color: '#8b5cf6', icon: '🍔', pct: 33 },
    { name: t('insights.shopping'), value: 540, color: '#d946ef', icon: '🛍️', pct: 23 },
    { name: t('insights.subs'), value: 320, color: '#06b6d4', icon: '📱', pct: 14 },
    { name: t('insights.transport'), value: 280, color: '#f59e0b', icon: '🚗', pct: 12 },
    { name: t('insights.other'), value: 420, color: '#64748b', icon: '✨', pct: 18 },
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
      className="p-6 pt-10 pb-24 space-y-8"
    >
      <div className="text-center mb-6">
        <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">{t('insights.this_month')}</p>
        <h1 className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60 mb-2">
          2,340 <span className="text-2xl text-muted-foreground font-bold">SAR</span>
        </h1>
        <div className="inline-flex items-center gap-1 text-red-500 bg-red-500/10 px-3 py-1 rounded-full text-sm font-bold">
          <TrendingUp className="w-4 h-4" /> {t('insights.vs_last')}
        </div>
      </div>

      <div className="h-[250px] w-full relative mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={8}
              dataKey="value"
              stroke="none"
              cornerRadius={8}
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
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{t('insights.total')}</p>
            <span className="text-2xl font-black">2.3k</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-8">
        {data.map((item, i) => (
          <motion.div 
            key={item.name}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col bg-card border rounded-2xl p-4 shadow-sm relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: item.color }} />
            <div className="flex justify-between items-center mb-2 pl-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{item.icon}</span>
                <span className="font-bold">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="font-bold">{item.value} SAR</span>
                <span className="text-xs text-muted-foreground ml-2">{item.pct}%</span>
              </div>
            </div>
            <div className="pl-2 w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{ width: 0 }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <Card className="border-0 bg-violet-600 shadow-xl shadow-violet-600/20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -z-10 blur-xl" />
        <CardContent className="p-6">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-xs font-bold text-violet-200 uppercase tracking-widest mb-1">{t('insights.goal_label')}</p>
              <h3 className="font-black text-xl">{t('insights.goal_title')}</h3>
            </div>
            <div className="text-right">
              <span className="font-black text-xl">680</span> <span className="text-sm text-violet-200">/ 1,200</span>
            </div>
          </div>
          <Progress value={57} className="h-3 mb-2 bg-black/20 [&>div]:bg-white" />
          <p className="text-sm text-right font-bold text-violet-100">{t('insights.goal_remaining')}</p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="font-black text-sm text-muted-foreground uppercase tracking-widest mb-4">{t('insights.nudges_title')}</h2>
        <AnimatePresence>
          {nudges.map((nudge, i) => (
            <motion.div 
              key={nudge.id}
              layout
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -50 }}
              transition={{ delay: i * 0.1, type: "spring" }}
            >
              <Card className="border-0 bg-card shadow-md relative overflow-hidden">
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                  nudge.type === 'warning' ? 'bg-orange-500' : 
                  nudge.type === 'success' ? 'bg-green-500' : 
                  'bg-blue-500'
                }`} />
                <CardContent className="p-4 flex gap-4 items-center">
                  <div className={`p-3 rounded-2xl ${
                    nudge.type === 'warning' ? 'bg-orange-500/10 text-orange-500' : 
                    nudge.type === 'success' ? 'bg-green-500/10 text-green-500' : 
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    <nudge.icon className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-bold flex-1 leading-snug">{nudge.text}</p>
                  <button 
                    onClick={() => dismissNudge(nudge.id)}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
        {nudges.length === 0 && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm font-bold text-muted-foreground py-8"
          >
            {t('insights.all_done')}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
