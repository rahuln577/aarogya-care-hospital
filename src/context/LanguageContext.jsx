import React, { createContext, useContext, useState, useEffect } from 'react';
import { UI_STRINGS, LOCALIZED_DATA } from '../data/translations';

const LANG_STORAGE_KEY = 'aarogya_care_lang_v1';
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'kn' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const value = {
    lang,
    setLang,
    t: UI_STRINGS[lang] || UI_STRINGS.en,
    data: LOCALIZED_DATA[lang] || LOCALIZED_DATA.en,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
