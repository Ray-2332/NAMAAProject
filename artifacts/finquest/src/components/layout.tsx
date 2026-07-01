import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Home, LayoutDashboard, Target, LineChart, BarChart2 } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { isRTL, lang, setLang, t } = useLang();

  const navItems = [
    { href: '/', icon: Home, label: t('nav.home') },
    { href: '/dashboard', icon: LayoutDashboard, label: t('nav.training') },
    { href: '/challenge', icon: Target, label: t('nav.quest') },
    { href: '/recap', icon: BarChart2, label: t('nav.recap') },
    { href: '/insights', icon: LineChart, label: t('nav.insights') },
  ];

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`min-h-[100dvh] flex flex-col w-full max-w-md mx-auto relative overflow-hidden bg-app text-foreground ${isRTL ? 'lang-ar' : ''}`}
    >
      {/* Premium ambient orbs — subtle, blurred, finance-inspired */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -end-24 w-[420px] h-[420px] rounded-full bg-violet-600/[0.08] blur-[120px]" />
        <div className="absolute bottom-40 -start-32 w-[380px] h-[380px] rounded-full bg-sky-600/[0.05] blur-[120px]" />
      </div>

      {/* Language toggle — refined glass pill */}
      <button
        data-testid="lang-toggle"
        onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
        className="fixed top-4 start-4 z-[60] glass-card rounded-full px-3 py-1.5 text-[11px] font-bold text-white/90 flex items-center gap-2 hover:bg-white/[0.04] transition-colors"
      >
        <span className={lang === 'en' ? 'text-white' : 'text-white/40'}>EN</span>
        <span className="text-white/15">·</span>
        <span className={lang === 'ar' ? 'text-white' : 'text-white/40'}>عربي</span>
      </button>

      <main className="flex-1 pb-24 overflow-y-auto">
        {children}
      </main>

      {/* Bottom nav — clean fintech, no neon */}
      <nav className="fixed bottom-0 w-full max-w-md z-50">
        <div className="mx-3 mb-3 glass-card-strong rounded-2xl">
          <div className="flex justify-around items-center h-16 px-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href || (location.startsWith(item.href) && item.href !== '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center justify-center w-full h-full text-white/45 hover:text-white/80 transition-colors data-[active=true]:text-white"
                  data-active={isActive}
                >
                  <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-violet-500/15 text-violet-300' : ''}`}>
                    <Icon className="w-[18px] h-[18px]" strokeWidth={2.25} />
                  </div>
                  <span className="text-[10px] font-semibold mt-0.5 tracking-tight">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
