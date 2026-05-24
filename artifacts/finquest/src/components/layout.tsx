import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Home, LayoutDashboard, Target, LineChart, BarChart2 } from 'lucide-react';

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/dashboard', icon: LayoutDashboard, label: 'Training' },
    { href: '/challenge', icon: Target, label: 'Quest' },
    { href: '/recap', icon: BarChart2, label: 'Recap' },
    { href: '/insights', icon: LineChart, label: 'Insights' },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col w-full max-w-md mx-auto relative overflow-hidden bg-background">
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
