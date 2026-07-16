import { Link } from 'wouter';
import { Compass, ArrowRight } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';

export default function NotFound() {
  const { lang, isRTL } = useLang();

  return (
    <div className="min-h-[100dvh] bg-[#F7F9FC] text-[#071E2F] flex flex-col items-center justify-center p-6 text-center gap-5">
      <div className="w-16 h-16 rounded-2xl bg-[#A88BE8]/10 flex items-center justify-center">
        <Compass className="w-8 h-8 text-[#A88BE8]" strokeWidth={2.25} />
      </div>
      <div>
        <h1 className="text-lg font-black mb-1.5">{lang === 'ar' ? 'الصفحة مو موجودة' : 'Page not found'}</h1>
        <p className="text-sm text-[#071E2F]/50 max-w-xs">
          {lang === 'ar' ? 'يمكن الرابط تغيّر أو الصفحة انتقلت.' : 'The link might be outdated or the page has moved.'}
        </p>
      </div>
      <Link href="/dashboard">
        <button
          data-testid="button-not-found-home"
          className="h-12 px-6 rounded-2xl text-sm font-bold bg-gradient-primary text-white shadow-md active:scale-[0.98] transition-all flex items-center gap-2"
        >
          {lang === 'ar' ? 'ارجع للرئيسية' : 'Back to home'}
          <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
        </button>
      </Link>
    </div>
  );
}
