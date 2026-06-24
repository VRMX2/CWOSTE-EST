'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Locale, defaultLocale, localeDirections, getTranslations, TranslationKeys } from './translations';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationKeys;
  dir: 'rtl' | 'ltr';
  isRTL: boolean;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== 'undefined') {
      localStorage.setItem('cwoste-locale', newLocale);
      document.documentElement.lang = newLocale;
      document.documentElement.dir = localeDirections[newLocale];
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('cwoste-locale') as Locale;
    if (saved && (saved === 'ar' || saved === 'fr')) {
      setLocale(saved);
    } else {
      setLocale(defaultLocale);
    }
  }, [setLocale]);

  const t = getTranslations(locale);
  const dir = localeDirections[locale];
  const isRTL = dir === 'rtl';

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, dir, isRTL }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
