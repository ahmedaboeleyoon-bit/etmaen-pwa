import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type AppLanguage = 'ar' | 'en';

export interface LanguageContextValue {
  lang: AppLanguage;
  isEn: boolean;
  isAr: boolean;
  dir: 'rtl' | 'ltr';
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
  t: (ar: string, en: string) => string;
}

export const LANG_STORAGE_KEY = 'etmaen_lang';

const TITLE_AR = 'اِطْمَئِنّ — رفيق الامتياز الطبي';
const TITLE_EN = 'Etmaen — Clinical Internship Companion';

export function getStoredLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'ar';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

export function applyDocumentLanguage(lang: AppLanguage): void {
  if (typeof document === 'undefined') return;
  const dir: 'rtl' | 'ltr' = lang === 'en' ? 'ltr' : 'rtl';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.title = lang === 'en' ? TITLE_EN : TITLE_AR;
}

const defaultLang: AppLanguage = 'ar';
const defaultContextValue: LanguageContextValue = {
  lang: defaultLang,
  isEn: false,
  isAr: true,
  dir: 'rtl',
  setLang: () => {},
  toggleLang: () => {},
  t: (ar: string, _en: string) => ar,
};

const LanguageContext = createContext<LanguageContextValue>(defaultContextValue);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(() => {
    const initial = getStoredLanguage();
    applyDocumentLanguage(initial);
    return initial;
  });

  useEffect(() => {
    applyDocumentLanguage(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [lang]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = (event: StorageEvent) => {
      if (event.key === LANG_STORAGE_KEY) {
        setLangState(event.newValue === 'en' ? 'en' : 'ar');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLang = useCallback((next: AppLanguage) => {
    const normalized: AppLanguage = next === 'en' ? 'en' : 'ar';
    applyDocumentLanguage(normalized);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors
    }
    setLangState(normalized);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: AppLanguage = prev === 'en' ? 'ar' : 'en';
      applyDocumentLanguage(next);
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (ar: string, en: string) => (lang === 'en' ? en : ar),
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isEn: lang === 'en',
      isAr: lang === 'ar',
      dir: lang === 'en' ? 'ltr' : 'rtl',
      setLang,
      toggleLang,
      t,
    }),
    [lang, setLang, toggleLang, t]
  );

  return React.createElement(LanguageContext.Provider, { value }, children);
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
