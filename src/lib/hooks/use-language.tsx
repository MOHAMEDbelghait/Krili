"use client";

import * as React from "react";
import { type Locale, type TranslationKey, t } from "@/lib/i18n";
import { defaultLocale, isRTL } from "@/lib/theme";

const LOCALE_STORAGE_KEY = "krili_locale";

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  tx: (key: TranslationKey) => string;
  isRTL: boolean;
}

const LocaleContext = React.createContext<LocaleContextType | null>(null);

export function LocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Initialize with absolutely deterministic defaults — same HTML on server & client.
  // The persisted locale is restored below after hydration.
  const [locale, setLocaleState] = React.useState<Locale>(defaultLocale);

  // Restore persisted locale after hydration (runs client-side only).
  const restoredLocaleRef = React.useRef<Locale>(defaultLocale);

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === "en" || stored === "fr" || stored === "ar") {
        restoredLocaleRef.current = stored;
      }
    } catch {
      // ignore localStorage errors, keep defaults
    }
  }, []);

  React.useEffect(() => {
    if (restoredLocaleRef.current !== defaultLocale) {
      setLocaleState(restoredLocaleRef.current);
    }
  }, []);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // ignore
    }
    if (typeof document !== "undefined") {
      document.documentElement.dir = isRTL(next) ? "rtl" : "ltr";
      document.documentElement.lang = next;
    }
  }, []);

  const tx = React.useCallback(
    (key: TranslationKey) => t(locale, key),
    [locale]
  );

  // Sync dir/lang on locale change (only on client)
  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dir = isRTL(locale) ? "rtl" : "ltr";
      document.documentElement.lang = locale;
    }
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, tx, isRTL: isRTL(locale) }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLanguage() {
  const ctx = React.useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LocaleProvider");
  }
  return ctx;
}
