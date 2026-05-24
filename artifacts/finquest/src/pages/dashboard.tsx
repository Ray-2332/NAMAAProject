import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useAppStore } from '@/lib/store';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Trophy, Target, Star, LockKeyhole, Play } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Dashboard() {
  const { virtualBalance, level, xp, score, streak } = useAppStore();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-10 space-y-6"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Virtual Balance</p>
          <h1 className="text-4xl font-black tracking-tight">{virtualBalance.toLocaleString()} SAR</h1>
        </div>
        <div className="bg-orange-500/10 text-orange-500 px-3 py-1 rounded-full font-bold flex items-center gap-1 text-sm border border-orange-500/20">
          <Flame className="w-4 h-4" /> {streak} days
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-primary text-primary-foreground border-none shadow-lg shadow-primary/20">
          <CardContent className="p-4">
            <p className="text-primary-foreground/70 text-xs font-bold uppercase mb-1">Level {level}</p>
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-bold">Pro Saver</span>
            </div>
            <Progress value={xp} className="h-2 bg-primary-foreground/20 [&>div]:bg-white" />
            <p className="text-[10px] mt-2 opacity-80 text-right">{xp}% to Lv {level + 1}</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card shadow-sm border-2">
          <CardContent className="p-4 flex flex-col items-center justify-center h-full">
            <p className="text-muted-foreground text-xs font-bold uppercase mb-1">Fin Score</p>
            <div className="text-3xl font-black text-secondary">{score}</div>
            <p className="text-[10px] text-muted-foreground mt-1">Top 15%</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold flex items-center gap-2"><Trophy className="w-4 h-4 text-accent" /> Badges Earned</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['Saver', 'Goal Setter', 'First Win'].map(b => (
            <Badge key={b} variant="secondary" className="px-3 py-1.5 rounded-lg border shadow-sm shrink-0">
              {b === 'Saver' && '💰'} {b === 'Goal Setter' && '🎯'} {b === 'First Win' && '🎉'} {b}
            </Badge>
          ))}
          <Badge variant="outline" className="px-3 py-1.5 rounded-lg border-dashed opacity-50 shrink-0">
            <LockKeyhole className="w-3 h-3 mr-1" /> Locked
          </Badge>
        </div>
      </div>

      <Card className="border-2 border-blue-500/20 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full -z-10" />
        <CardContent className="p-5">
          <div className="flex gap-3 mb-4">
            <div className="bg-blue-500/20 p-3 rounded-xl h-fit">
              <Target className="w-6 h-6 text-blue-500" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-muted-foreground uppercase">Current Goal</p>
              <h3 className="font-bold text-lg leading-tight">Save for a new phone</h3>
              <p className="text-sm font-medium mt-1">680 <span className="text-muted-foreground">/ 1,200 SAR</span></p>
            </div>
          </div>
          <Progress value={(680/1200)*100} className="h-3" />
        </CardContent>
      </Card>

      <Link href="/challenge">
        <Button size="lg" className="w-full h-16 text-lg rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform group" data-testid="btn-start-challenge">
          Start Today's Challenge
          <Play className="ml-2 w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
        </Button>
      </Link>

      <div>
        <h2 className="font-bold mb-3 text-sm text-muted-foreground">Upcoming Challenges</h2>
        <div className="space-y-2">
          <div className="bg-card border p-3 rounded-xl flex items-center justify-between opacity-50">
            <div className="flex items-center gap-3">
              <div className="bg-muted p-2 rounded-lg"><LockKeyhole className="w-4 h-4" /></div>
              <span className="font-semibold text-sm">The Unexpected Bill</span>
            </div>
            <span className="text-xs font-bold bg-muted px-2 py-1 rounded">Lv 3 Req</span>
          </div>
          <div className="bg-card border p-3 rounded-xl flex items-center justify-between opacity-50">
            <div className="flex items-center gap-3">
              <div className="bg-muted p-2 rounded-lg"><LockKeyhole className="w-4 h-4" /></div>
              <span className="font-semibold text-sm">Investment 101</span>
            </div>
            <span className="text-xs font-bold bg-muted px-2 py-1 rounded">Lv 4 Req</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
