import { createContext, useContext, useMemo, type ReactNode } from 'react';

import type { Locale, Translations } from './types';
import { en, fr } from './locales';

const translations: Record<Locale, Translations> = { fr, en };

const detectLocale = (): Locale => {
  const browserLang = navigator.language.slice(0, 2).toLowerCase();
  return browserLang === 'fr' ? 'fr' : 'en';
};

type LocaleContextValue = {
  locale: Locale;
  t: Translations;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const value = useMemo(() => {
    const locale = detectLocale();
    return { locale, t: translations[locale] };
  }, []);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
};

export const useLocale = (): Locale => {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx.locale;
};

export const useT = (): Translations => {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useT must be used within LocaleProvider');
  return ctx.t;
};
