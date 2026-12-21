"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, resolveLocale, translate } from "../lib/i18n";

const LocaleContext = createContext(null);

export function LocaleProvider({ initialLocale, children }) {
  const [locale, setLocaleState] = useState(() => resolveLocale(initialLocale));
  const router = useRouter();

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((nextLocale) => {
    const validLocale = resolveLocale(nextLocale);
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${LOCALE_COOKIE}=${validLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    setLocaleState(validLocale);
    router.refresh();
  }, [router]);

  const t = useCallback((value) => translate(value, locale), [locale]);
  const context = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  return (
    <LocaleContext.Provider value={context}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
