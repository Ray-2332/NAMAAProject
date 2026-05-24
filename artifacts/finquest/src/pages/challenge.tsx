import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Coins, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';

const CHOICES = [
  { id: 1, text: "💸 Go and spend 180 SAR", balanceDiff: -180, scoreDiff: -20, msg: "Your wallet just screamed. Maybe rethink this one. 😬" },
  { id: 2, text: "🍕 Suggest a cheaper place", balanceDiff: -60, scoreDiff: +15, msg: "Good balance! You protected your goal without killing the vibe. 🎉" },
  { id: 3, text: "🏠 Skip and save", balanceDiff: 0, scoreDiff: +30, msg: "Okay Queen of Saving, that was a POWER move. 💪" },
  { id: 4, text: "💰 Use your savings buffer", balanceDiff: -180, scoreDiff: +5, msg: "Smart use of buffers! Financial maturity unlocked. 🧠" },
];

export default function Challenge() {
  const [selected, setSelected] = useState<typeof CHOICES[0] | null>(null);
  const { virtualBalance, setVirtualBalance, score, setScore } = useAppStore();
  const [, setLocation] = useLocation();

  const handleSelect = (choice: typeof CHOICES[0]) => {
    setSelected(choice);
    setVirtualBalance(prev => prev + choice.balanceDiff);
    setScore(prev => prev + choice.scoreDiff);
  };

  return (
    <div className="flex flex-col min-h-[100dvh] p-6 pt-12 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -z-10" />
      
      <div className="flex justify-between items-center mb-8">
        <Badge value={virtualBalance.toLocaleString() + " SAR"} icon={<Coins className="w-4 h-4 text-accent" />} />
        <Badge value={"Score: " + score} icon={<TrendingUp className="w-4 h-4 text-green-500" />} />
      </div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <p className="text-sm font-bold text-secondary uppercase tracking-wider mb-2">Today's Scenario</p>
        <h1 className="text-2xl font-black leading-snug">
          Your friends invited you to a trendy new restaurant, but you've been saving hard for your new phone 📱. What do you do?
        </h1>
      </motion.div>

      <div className="grid gap-3 flex-1">
        <AnimatePresence>
          {!selected ? CHOICES.map((choice, i) => (
            <motion.div
              key={choice.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card 
                className="cursor-pointer hover:border-primary hover:shadow-md transition-all active:scale-[0.98]"
                onClick={() => handleSelect(choice)}
                data-testid={`challenge-choice-${choice.id}`}
              >
                <CardContent className="p-5 font-semibold text-lg">
                  {choice.text}
                </CardContent>
              </Card>
            </motion.div>
          )) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-auto mb-10"
            >
              <Card className="border-2 border-primary shadow-xl shadow-primary/20 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary" />
                <CardContent className="p-6 pt-8 text-center space-y-6">
                  <div className="text-6xl mb-2">
                    {selected.scoreDiff > 10 ? '🎉' : selected.scoreDiff < 0 ? '😬' : '🧠'}
                  </div>
                  <h3 className="text-xl font-bold">{selected.msg}</h3>
                  
                  <div className="flex justify-center gap-6 pt-4 border-t">
                    <div className="text-center">
                      <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Balance</p>
                      <p className={`font-black text-xl flex items-center justify-center gap-1 ${selected.balanceDiff < 0 ? 'text-red-500' : 'text-green-500'}`}>
                        {selected.balanceDiff < 0 ? <TrendingDown className="w-5 h-5"/> : <TrendingUp className="w-5 h-5"/>}
                        {selected.balanceDiff === 0 ? '+0' : selected.balanceDiff}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Score</p>
                      <p className={`font-black text-xl flex items-center justify-center gap-1 ${selected.scoreDiff < 0 ? 'text-red-500' : 'text-green-500'}`}>
                        {selected.scoreDiff < 0 ? <TrendingDown className="w-5 h-5"/> : <TrendingUp className="w-5 h-5"/>}
                        {selected.scoreDiff > 0 ? '+' : ''}{selected.scoreDiff}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Button 
                size="lg" 
                className="w-full h-16 mt-6 rounded-2xl text-lg group"
                onClick={() => setLocation('/unlock')}
                data-testid="btn-next-challenge"
              >
                Continue <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Badge({ value, icon }: { value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-card border shadow-sm px-4 py-2 rounded-full font-bold flex items-center gap-2 text-sm">
      {icon} {value}
    </div>
  );
}
