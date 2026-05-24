import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Home, LayoutDashboard, Target, LineChart, BarChart2 } from 'lucide-react';
import { useLang } from '@/lib/i18n';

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
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-[100dvh] flex flex-col w-full max-w-md mx-auto relative overflow-hidden bg-background ${isRTL ? 'lang-ar' : ''}`}>
      <button 
        data-testid="lang-toggle"
        onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
        className="fixed top-4 start-4 z-[60] bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 text-xs font-bold text-white flex items-center gap-1.5"
      >
        <span className={lang === 'en' ? 'text-white' : 'text-white/50'}>EN</span>
        <span className="text-white/30">|</span>
        <span className={lang === 'ar' ? 'text-white' : 'text-white/50'}>عربي</span>
      </button>

      <main className="flex-1 pb-24 overflow-y-auto">
        {children}
      </main>

      <nav className="fixed bottom-0 w-full max-w-md bg-card/80 backdrop-blur-xl border-t z-50">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (location.startsWith(item.href) && item.href !== '/');
            return (
              <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-primary transition-colors data-[active=true]:text-primary" data-active={isActive}>
                <div className={`p-1 rounded-full ${isActive ? 'bg-primary/10 text-primary' : ''}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
