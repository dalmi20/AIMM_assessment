import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LANGUAGES, translate } from "@/lib/i18n";
import type { Language, TranslationKey, TranslationVars } from "@/lib/i18n";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey, vars?: TranslationVars) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: React.ReactNode;
  defaultLanguage?: Language;
}

export function LanguageProvider({
  children,
  defaultLanguage = "fr",
}: LanguageProviderProps) {
  const [lang, setLang] = useState<Language>(() => {
    const stored = localStorage.getItem("language");
    return LANGUAGES.includes(stored as Language)
      ? (stored as Language)
      : defaultLanguage;
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("language", lang);
  }, [lang]);

  const t = useCallback(
    (key: TranslationKey, vars?: TranslationVars) => translate(lang, key, vars),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
