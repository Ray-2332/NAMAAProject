import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, ArrowRight } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { useSignup, useSetJourney, ApiError } from '@workspace/api-client-react';
import type { Journey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import namaaMark from '@/assets/namaa-mark.png';

const PENDING_JOURNEY_KEY = 'namaa-pending-journey';

export default function Signup() {
  const { lang } = useLang();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const signupMutation = useSignup();
  const setJourneyMutation = useSetJourney();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signupMutation.mutateAsync({ data: { email, password } });

      const pendingJourney = localStorage.getItem(PENDING_JOURNEY_KEY) as Journey | null;
      if (pendingJourney) {
        try {
          await setJourneyMutation.mutateAsync({ data: { journey: pendingJourney } });
        } finally {
          localStorage.removeItem(PENDING_JOURNEY_KEY);
        }
      }

      await queryClient.invalidateQueries();
      setLocation('/dashboard');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.data && typeof err.data === 'object' && 'error' in err.data ? String((err.data as { error: unknown }).error) : err.message);
      } else {
        setError(lang === 'ar' ? 'صار خطأ، حاول مرة ثانية.' : 'Something went wrong, try again.');
      }
    }
  };

  const isPending = signupMutation.isPending || setJourneyMutation.isPending;

  return (
    <div className="min-h-[100dvh] bg-[#F7F9FC] text-[#071E2F] flex flex-col p-6 pt-16 pb-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center mb-10">
        <img src={namaaMark} alt="NAMAA" className="w-14 h-14 object-contain mb-4" />
        <h1 className="text-xl font-black">{lang === 'ar' ? 'أنشئ حسابك' : 'Create your account'}</h1>
        <p className="text-sm text-[#071E2F]/50 mt-1">
          {lang === 'ar' ? 'احفظ مسارك وتقدّمك عشان ما تضيع' : 'Save your journey and progress'}
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <div>
          <label className="text-xs font-bold text-[#071E2F]/60 mb-1.5 block">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</label>
          <Input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-testid="input-signup-email"
            className="h-12 rounded-xl"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-[#071E2F]/60 mb-1.5 block">{lang === 'ar' ? 'كلمة المرور' : 'Password'}</label>
          <Input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            data-testid="input-signup-password"
            className="h-12 rounded-xl"
          />
          <p className="text-[11px] text-[#071E2F]/40 mt-1.5">{lang === 'ar' ? '8 أحرف على الأقل' : 'At least 8 characters'}</p>
        </div>

        {error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-semibold text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
            {error}
          </motion.p>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          data-testid="button-signup-submit"
          className="w-full h-14 mt-2 rounded-2xl text-base font-bold bg-gradient-primary hover:opacity-90 text-white border-0 cta-glow active:scale-[0.98] transition-all shadow-md"
        >
          {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : (
            <>
              {lang === 'ar' ? 'إنشاء الحساب' : 'Create account'}
              <ArrowRight className={`w-5 h-5 ${lang === 'ar' ? 'me-2 rotate-180' : 'ms-2'}`} />
            </>
          )}
        </Button>
      </motion.form>

      <p className="text-center text-sm text-[#071E2F]/50 mt-6">
        {lang === 'ar' ? 'عندك حساب؟' : 'Already have an account?'}{' '}
        <Link href="/login" className="font-bold text-[#7C5CD6]">
          {lang === 'ar' ? 'سجّل الدخول' : 'Log in'}
        </Link>
      </p>
    </div>
  );
}
