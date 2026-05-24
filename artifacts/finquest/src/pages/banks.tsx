import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, TrendingUp, Users, BookOpen, Sparkles, LineChart } from 'lucide-react';

const props = [
  { icon: TrendingUp, title: "Increases youth engagement", desc: "Gamification keeps Gen Z checking their app daily, not just on payday." },
  { icon: Users, title: "Builds future customers", desc: "Catch them early, build trust, and transition them to real credit products." },
  { icon: BookOpen, title: "Supports financial literacy", desc: "Meets CSR goals while delivering tangible product value." },
  { icon: Sparkles, title: "Modern brand image", desc: "Sheds the 'boring bank' stereotype with a UI that feels like TikTok." },
  { icon: LineChart, title: "Behavioral data", desc: "Understand spending psychology before extending credit lines." },
];

export default function Banks() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-16 pb-24 space-y-10 bg-zinc-950 text-white min-h-[100dvh] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="text-center space-y-6 relative z-10">
        <Badge className="px-4 py-1.5 bg-gradient-to-r from-violet-600 to-cyan-600 border-0 text-white font-black tracking-[0.2em] uppercase">
          B2B2C Model
        </Badge>
        <h1 className="text-5xl font-black tracking-tight leading-[1.1]">
          Why Banks Love <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">FinQuest</span>
        </h1>
        <p className="text-white/70 max-w-sm mx-auto text-lg leading-relaxed">
          The financial literacy layer for the next generation of banking customers.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center backdrop-blur-md">
          <p className="text-2xl font-black text-violet-400 mb-1">18-28</p>
          <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Target Age</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center backdrop-blur-md">
          <p className="text-2xl font-black text-cyan-400 mb-1">3x</p>
          <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Engagement</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center backdrop-blur-md">
          <p className="text-2xl font-black text-fuchsia-400 mb-1">67%</p>
          <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Improved</p>
        </div>
      </div>

      <div className="grid gap-4 relative z-10">
        {props.map((prop, i) => (
          <motion.div
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-md overflow-hidden group hover:bg-white/10 transition-colors">
              <CardContent className="p-5 flex gap-4 items-start relative">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-violet-500 to-cyan-500 opacity-50" />
                <div className="text-white/20 font-black text-xl shrink-0 w-6">0{i+1}</div>
                <div className="bg-gradient-to-br from-violet-500/20 to-cyan-500/20 p-3 rounded-2xl text-white shrink-0 shadow-inner border border-white/10">
                  <prop.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-white">{prop.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed font-medium">{prop.desc}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="py-8 relative z-10">
        <h3 className="text-center font-black uppercase text-xs tracking-[0.2em] text-white/50 mb-8">White-Label Ready</h3>
        <div className="relative mx-auto w-64 h-24 border border-white/20 rounded-3xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl shadow-2xl">
          <Building2 className="w-8 h-8 text-white mr-3" />
          <span className="font-black text-xl text-white tracking-wide">Your Bank</span>
          
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            animate={{ x: ['-200%', '200%'] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 0.5 }}
          />
        </div>
      </div>

      <div className="relative z-10">
        <Button size="lg" className="w-full h-16 text-lg font-bold rounded-2xl bg-white text-black hover:bg-white/90 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
          Request a Demo
        </Button>
        <p className="text-center text-xs font-bold text-white/40 mt-4 tracking-wide">
          NO COMMITMENT REQUIRED
        </p>
      </div>
    </motion.div>
  );
}
