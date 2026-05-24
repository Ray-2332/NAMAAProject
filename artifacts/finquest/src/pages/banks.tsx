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
      className="p-6 pt-12 pb-24 space-y-8 bg-zinc-50 dark:bg-zinc-950 min-h-[100dvh]"
    >
      <div className="text-center space-y-4">
        <Badge variant="outline" className="px-4 py-1.5 border-primary text-primary font-bold tracking-widest uppercase">
          B2B2C Model
        </Badge>
        <h1 className="text-4xl font-black tracking-tight leading-tight">
          Why Banks Love <span className="text-primary">FinQuest</span>
        </h1>
        <p className="text-muted-foreground max-w-sm mx-auto">
          A white-label solution to acquire, engage, and educate the next generation of banking customers.
        </p>
      </div>

      <div className="grid gap-4 relative">
        {props.map((prop, i) => (
          <motion.div
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-shadow">
              <CardContent className="p-5 flex gap-4 items-start relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="bg-primary/10 p-3 rounded-2xl text-primary shrink-0 group-hover:scale-110 transition-transform">
                  <prop.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{prop.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{prop.desc}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="my-12">
        <h3 className="text-center font-bold uppercase text-xs tracking-widest text-muted-foreground mb-6">White-Label Ready</h3>
        <div className="relative mx-auto w-48 h-16 border-2 border-dashed border-muted-foreground/30 rounded-2xl flex items-center justify-center overflow-hidden bg-card">
          <Building2 className="w-6 h-6 text-muted-foreground mr-2" />
          <span className="font-bold text-muted-foreground">Your Bank Logo</span>
          
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 dark:via-white/10 to-transparent skew-x-12"
            animate={{ x: ['-200%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
        </div>
      </div>

      <Button size="lg" className="w-full h-16 text-lg rounded-2xl shadow-xl hover:scale-[1.02] transition-transform">
        Request a Demo
      </Button>
      
      <p className="text-center text-xs text-muted-foreground mt-4">
        *This is a non-functional mockup for hackathon judging purposes.
      </p>
    </motion.div>
  );
}
