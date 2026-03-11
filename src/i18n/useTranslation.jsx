
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import i18n from './i18n';

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(i18n.currentLocale);
  const [ready, setReady] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    i18n.init().then(() => {
      if (mountedRef.current) {
        setLocaleState(i18n.currentLocale);
        setReady(true);
      }
    });

    const unsubscribe = i18n.subscribe(newLocale => {
      if (mountedRef.current) setLocaleState(newLocale);
    });

    return () => {
      mountedRef.current = false;
      unsubscribe();
    };
  }, []);

  const setLocale = useCallback(async newLocale => {
    await i18n.setLocale(newLocale);
  }, []);

  const value = {
    locale,
    t: i18n.t.bind(i18n),
    setLocale,
    isRTL: i18n.isRTL,
    rowDirection: i18n.rowDirection,
    textAlign: i18n.textAlign,
    ready,
  };

  if (!ready) return null;

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 *
 * @returns {{
 *   t: (key: string, params?: object) => string,
 *   locale: string,
 *   setLocale: (locale: string) => Promise<void>,
 *   isRTL: boolean,
 *   rowDirection: object,
 *   textAlign: object,
 *   ready: boolean,
 * }}
 *
 */
export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('[useTranslation] Must be used inside <I18nProvider>');
  }
  return ctx;
}

export default useTranslation;