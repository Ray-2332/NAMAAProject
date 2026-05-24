import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, Target, Search, X } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useState } from 'react';

const data = [
  { name: 'Food', value: 780, color: 'hsl(var(--chart-1))', icon: '🍔' },
  { name: 'Shopping', value: 540, color: 'hsl(var(--chart-2))', icon: '🛍️' },
  { name: 'Subs', value: 320, color: 'hsl(var(--chart-3))', icon: '📱' },
  { name: 'Transport', value: 280, color: 'hsl(var(--chart-4))', icon: '🚗' },
  { name: 'Other', value: 420, color: 'hsl(var(--chart-5))', icon: '✨' },
];

export default function Insights() {
  const [nudges, setNudges] = useState([
    { id: 1, type: 'warning', icon: AlertCircle, text: "You spent 35% more on food this week 🍔 — you okay?" },
    { id: 2, type: 'success', icon: Target, text: "You're 57% to your phone goal! Don't let one impulse buy ruin the streak 💪" },
    { id: 3, type: 'info', icon: Search, text: "3 subscriptions detected. Want to review them? 🔍" }
  ]);

  const dismissNudge = (id: number) => {
    setNudges(nudges.filter(n => n.id !== id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-10 space-y-6"
    >
      <div className="text-center mb-8">
        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">This Month</p>
        <h1 className="text-5xl font-black">2,340 <span className="text-2xl text-muted-foreground">SAR</span></h1>
      </div>

      <div className="h-[200px] w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => `${value} SAR`}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <span className="text-2xl font-bold">5</span>
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Categories</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        {data.map(item => (
          <div key={item.name} className="flex items-center gap-2 bg-card border p-2.5 rounded-xl shadow-sm">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ backgroundColor: `${item.color}20` }}>
              {item.icon}
            </div>
            <div>
              <p className="text-xs font-bold">{item.name}</p>
              <p className="text-[10px] text-muted-foreground">{item.value} SAR</p>
            </div>
          </div>
        ))}
      </div>

      <Card className="border-2 border-primary/20 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
        <CardContent className="p-5">
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-xs font-bold text-primary uppercase">Active Goal</p>
              <h3 className="font-bold text-lg">Phone Goal</h3>
            </div>
            <div className="text-right">
              <span className="font-bold">680</span> <span className="text-xs text-muted-foreground">/ 1,200</span>
            </div>
          </div>
          <Progress value={57} className="h-3 mb-2" />
          <p className="text-xs text-right text-muted-foreground font-medium">57% completed</p>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-4">AI Coach Nudges</h2>
        {nudges.map(nudge => (
          <motion.div 
            key={nudge.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <Card className="border shadow-sm">
              <CardContent className="p-4 flex gap-3 items-start relative">
                <div className={`mt-0.5 p-2 rounded-full ${
                  nudge.type === 'warning' ? 'bg-orange-500/10 text-orange-500' : 
                  nudge.type === 'success' ? 'bg-green-500/10 text-green-500' : 
                  'bg-blue-500/10 text-blue-500'
                }`}>
                  <nudge.icon className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium pr-6 leading-snug">{nudge.text}</p>
                <button 
                  onClick={() => dismissNudge(nudge.id)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        {nudges.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-8">All caught up! You're doing great. 🌟</p>
        )}
      </div>
    </motion.div>
  );
}
