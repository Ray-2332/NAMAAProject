import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-[100dvh] p-6 text-center"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-20 h-20 bg-primary rounded-3xl rotate-12 flex items-center justify-center mb-8 shadow-2xl shadow-primary/50"
      >
        <Sparkles className="w-10 h-10 text-white" />
      </motion.div>

      <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/70">
        Don't just learn money.<br/>
        <span className="text-primary">Live it.</span>
      </h1>
      
      <p className="text-lg text-muted-foreground mb-8 max-w-sm">
        A gamified financial coach that turns spending habits into smarter decisions.
      </p>

      <div className="flex flex-col gap-4 w-full max-w-xs mb-12">
        <Link href="/quiz">
          <Button size="lg" className="w-full text-lg h-14 rounded-2xl shadow-lg shadow-primary/25 hover:scale-[1.02] transition-transform" data-testid="button-start-journey">
            Start the Journey <ArrowRight className="ml-2" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 text-left w-full">
        <div className="bg-card border p-4 rounded-2xl flex items-start gap-3 shadow-sm">
          <div className="bg-secondary/10 p-2 rounded-xl text-secondary mt-1">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Safe Training First</h3>
            <p className="text-xs text-muted-foreground mt-1">Start with virtual-money challenges to build confidence without risk.</p>
          </div>
        </div>
        <div className="bg-card border p-4 rounded-2xl flex items-start gap-3 shadow-sm">
          <div className="bg-accent/10 p-2 rounded-xl text-accent mt-1">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Unlock Real Insights</h3>
            <p className="text-xs text-muted-foreground mt-1">Connect your account later for smart nudges based on real spending.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
