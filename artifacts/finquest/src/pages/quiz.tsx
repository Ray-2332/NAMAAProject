import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/lib/store';
import { Sparkles } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    text: "If you receive 500 SAR, what do you do first?",
    options: ["Save it all", "Spend some", "Invest it", "Give to family"]
  },
  {
    id: 2,
    text: "You see a limited-time sale on something you want. What happens?",
    options: ["Buy immediately", "Wait and think", "Skip it", "Compare prices"]
  },
  {
    id: 3,
    text: "Friends invite you to an expensive dinner before the end of the month. What do you choose?",
    options: ["Go anyway", "Suggest cheaper place", "Skip and stay in", "Pay and feel guilty"]
  },
  {
    id: 4,
    text: "Do you usually track your spending?",
    options: ["Always", "Sometimes", "Rarely", "Never"]
  },
  {
    id: 5,
    text: "What financial goal matters most to you?",
    options: ["Emergency fund", "Travel", "New phone/gadget", "Investment"]
  }
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const { setPersonality } = useAppStore();
  const [, setLocation] = useLocation();

  const handleAnswer = () => {
    if (step < QUESTIONS.length - 1) {
      setStep(s => s + 1);
    } else {
      // Logic to determine personality could go here based on answers.
      // Mocking it to randomly pick one for now.
      const personalities = ['👑 Queen of Saving', '❤️ Emotional Spender', '⚖️ Balanced Boss', '🚀 YOLO Buyer'] as const;
      const result = personalities[Math.floor(Math.random() * personalities.length)];
      setPersonality(result);
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center min-h-[100dvh] p-6 text-center"
      >
        <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mb-6">
          <Sparkles className="w-12 h-12 text-accent" />
        </div>
        <h2 className="text-2xl font-bold mb-2 text-muted-foreground">Your Financial Persona is...</h2>
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card border-2 border-primary/50 shadow-xl shadow-primary/20 p-8 rounded-3xl w-full max-w-sm mb-12"
        >
          <h1 className="text-3xl font-black text-primary mb-4">
            {useAppStore().personality}
          </h1>
          <p className="text-muted-foreground text-sm">
            {useAppStore().personality === '👑 Queen of Saving' && 'Disciplined, goal-oriented, and unshakeable.'}
            {useAppStore().personality === '❤️ Emotional Spender' && 'Impulsive, socially driven, loves treating people.'}
            {useAppStore().personality === '⚖️ Balanced Boss' && 'Thoughtful, strategic, knows when to save and when to spend.'}
            {useAppStore().personality === '🚀 YOLO Buyer' && 'Spontaneous, lives for now, treats every day like payday.'}
          </p>
        </motion.div>
        
        <Button 
          size="lg" 
          className="w-full max-w-sm h-14 rounded-2xl text-lg"
          onClick={() => setLocation('/dashboard')}
          data-testid="button-start-training"
        >
          Start Training
        </Button>
      </motion.div>
    );
  }

  const currentQ = QUESTIONS[step];

  return (
    <div className="flex flex-col min-h-[100dvh] p-6 pt-12">
      <div className="mb-8">
        <div className="flex justify-between text-sm font-bold text-muted-foreground mb-4">
          <span>Question {step + 1} of {QUESTIONS.length}</span>
          <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
        </div>
        <Progress value={((step + 1) / QUESTIONS.length) * 100} className="h-3" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          className="flex-1 flex flex-col"
        >
          <h2 className="text-2xl font-bold mb-8 leading-snug">{currentQ.text}</h2>
          
          <div className="flex flex-col gap-3 mt-auto mb-8">
            {currentQ.options.map((opt, i) => (
              <Button
                key={i}
                variant="outline"
                className="h-16 justify-start text-left px-6 rounded-2xl border-2 hover:border-primary hover:bg-primary/5 transition-all text-base font-semibold"
                onClick={handleAnswer}
                data-testid={`quiz-option-${i}`}
              >
                {opt}
              </Button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
