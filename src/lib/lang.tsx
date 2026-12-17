"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Lang = "hi" | "en";

const LangContext = createContext<{ lang: Lang; t: (hi: string, en: string) => string; toggle: () => void }>({
  lang: "hi",
  t: (_hi, en) => en,
  toggle: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("hi");

  useEffect(() => {
    const stored = window.localStorage.getItem("hb_lang") as Lang | null;
    if (stored === "hi" || stored === "en") setLang(stored);
  }, []);

  const toggle = () =>
    setLang((prev) => {
      const next = prev === "hi" ? "en" : "hi";
      window.localStorage.setItem("hb_lang", next);
      return next;
    });

  const t = (hi: string, en: string) => (lang === "hi" ? hi : en);

  return <LangContext.Provider value={{ lang, t, toggle }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
