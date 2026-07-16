import { useState, useEffect, type ReactNode } from 'react';
import { LangContext, type Lang } from './i18n-context';

export function LangProvider({ children }: { children: ReactNode }) {
  // Arabic-first product — English remains fully supported via the toggle.
  const [lang, setLangState] = useState<Lang>('ar');

  useEffect(() => {
    const saved = localStorage.getItem('fq-lang') as Lang;
    if (saved === 'en' || saved === 'ar') {
      setLangState(saved);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('fq-lang', l);
  };

  return (
    <LangContext.Provider value={{ lang, setLang, isRTL: lang === 'ar' }}>
      {children}
    </LangContext.Provider>
  );
}
