import { createContext, useContext } from 'react';

export type Lang = 'en' | 'ar';

export interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  isRTL: boolean;
}

export const LangContext = createContext<LangContextType | undefined>(undefined);

export function useLang() {
  const context = useContext(LangContext);
  if (!context) {
    throw new Error('useLang must be used within a LangProvider');
  }
  return context;
}
