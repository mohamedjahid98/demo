"use client";

import { createContext, useContext, type ReactNode } from "react";
import { en, type TranslationKeys } from "@/i18n";

interface LanguageContextValue {
  t: TranslationKeys;
}

const LanguageContext = createContext<LanguageContextValue>({ t: en });

export function LanguageProvider({ children }: { children: ReactNode }) {
  return (
    <LanguageContext.Provider value={{ t: en }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
