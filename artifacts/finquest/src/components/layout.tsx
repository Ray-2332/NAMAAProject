import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { LayoutDashboard, Target, TrendingUp, Trophy, User } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import namaaMark from '@/assets/namaa-mark.png';

// Routes with no chrome — pre-auth flow (splash, onboarding, login, signup).
const NO_CHROME_ROUTES = new Set(['/', '/quiz', '/login', '/signup']);

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { isRTL, lang, setLang } = useLang();
  const showChrome = !NO_CHROME_ROUTES.has(location);

  const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: lang === 'ar' ? 'الرئيسية' : 'Home' },
    { href: '/challenge', icon: Target, label: lang === 'ar' ? 'التحديات' : 'Challenges' },
    { href: '/habits', icon: TrendingUp, label: lang === 'ar' ? 'عاداتي' : 'Habits' },
    { href: '/achievements', icon: Trophy, label: lang === 'ar' ? 'الإنجازات' : 'Achievements' },
    { href: '/profile', icon: User, label: lang === 'ar' ? 'حسابي' : 'Profile' },
  ];

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`min-h-[100dvh] flex flex-col w-full max-w-md mx-auto relative overflow-hidden bg-app text-foreground ${isRTL ? 'lang-ar' : ''}`}
    >
      {/* Light background orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -end-24 w-[420px] h-[420px] rounded-full bg-[#F7B1A3]/10 blur-[120px]" />
        <div className="absolute bottom-40 -start-32 w-[380px] h-[380px] rounded-full bg-[#A88BE8]/10 blur-[120px]" />
      </div>

      {/* Language toggle */}
      <button
        data-testid="lang-toggle"
        onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
        className="fixed top-4 start-4 z-[60] bg-white rounded-full px-4 py-1.5 text-[11px] font-medium text-[#071E2F]/70 flex items-center gap-2 hover:bg-white/90 transition-colors shadow-sm border border-[#071E2F]/5"
      >
        <span className={lang === 'en' ? 'text-[#071E2F] font-bold' : 'text-[#071E2F]/40'}>EN</span>
        <span className="text-[#071E2F]/10">·</span>
        <span className={lang === 'ar' ? 'text-[#071E2F] font-bold' : 'text-[#071E2F]/40'}>عربي</span>
      </button>

      {showChrome && (
        <Link
          href="/dashboard"
          aria-label={lang === 'ar' ? 'نماء — الرئيسية' : 'NAMAA — Home'}
          className="fixed top-4 end-4 z-[60] bg-white rounded-full ps-1.5 pe-3.5 py-1 flex items-center gap-2 shadow-sm border border-[#071E2F]/5 hover:bg-white/90 transition-colors"
          data-testid="nav-brand"
        >
          <img src={namaaMark} alt="" className="h-7 w-7 object-contain drop-shadow-sm" />
          <span className="text-[12px] font-bold text-[#071E2F] leading-none">{lang === 'ar' ? 'نماء' : 'NAMAA'}</span>
        </Link>
      )}

      <main className={`flex-1 overflow-y-auto ${showChrome ? 'pb-28' : ''}`}>{children}</main>

      {/* Bottom nav — Dark Navy */}
      {showChrome && (
        <nav className="fixed bottom-0 w-full max-w-md z-50">
          <div className="mx-4 mb-4 bg-navy rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <div className="flex justify-around items-center h-16 px-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex flex-col items-center justify-center w-full h-full text-white/40 hover:text-white transition-colors"
                    data-active={isActive}
                  >
                    <div className={`p-1.5 rounded-2xl transition-all duration-300 ${isActive ? 'text-white bg-white/10' : 'text-white/40'}`}>
                      <Icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    {isActive && <span className="text-[10px] font-medium mt-0.5 tracking-wide text-white">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
