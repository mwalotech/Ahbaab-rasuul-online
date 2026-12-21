"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Locale } from "@/types";
import { dictionaries, LOCALES, type Dictionary } from "@/data/translations";

interface LanguageValue { locale: Locale; dir: "ltr" | "rtl"; t: Dictionary; setLocale: (l: Locale) => void }
const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ initial, children }: { initial: Locale; children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initial);
  const dir = LOCALES.find((l) => l.code === locale)?.dir ?? "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    try { localStorage.setItem("lang", l); } catch { /* storage may be unavailable */ }
  }, []);

  const value = useMemo(() => ({ locale, dir, t: dictionaries[locale], setLocale }), [locale, dir, setLocale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguageContext(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
