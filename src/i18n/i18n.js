

import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart'
import {getLocales} from 'react-native-localize'
import { STORAGE_KEY } from '@/utils/constants';


/** @type {'fr' | 'en' | 'ar'} */
export const LANGUAGES = Object.freeze({
  FR: 'fr',
  EN: 'en',
  AR: 'ar',
});


const RTL_LANGUAGES = new Set(['ar']);


const LOADERS = {
  fr: () => import('@/i18n/translations/fr').then(m => m.default),
  en: () => import('@/i18n/translations/en').then(m => m.default),
  ar: () => import('@/i18n/translations/ar').then(m => m.default),
};


class I18n {
  constructor() {
    /** @type {'fr' | 'en' | 'ar'} */
    this.locale = LANGUAGES.FR;

    /** @type {Record<string, any>} */
    this._translations = {};

    /** @type {Array<(locale: string) => void>} */
    this._listeners = [];

    /** @type {boolean} */
    this._initialized = false;
  }

  async init() {
    if (this._initialized) return;

    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved && LOADERS[saved]) {
        await this._loadLocale(saved);
        this._initialized = true;
        return;
      }
    } catch (_) {

    }

    const deviceLang = this._detectDeviceLanguage();
    await this._loadLocale(deviceLang);
    this._initialized = true;
  }

  /**
   * @returns {'fr' | 'en' | 'ar'}
   */
  _detectDeviceLanguage() {
    try {
      const { languageCode } = getLocales()[0] ?? {};
      if (languageCode && LOADERS[languageCode]) return languageCode;
    } catch (_) {

    }
    return LANGUAGES.FR;
  }


  /**
   * @param {'fr' | 'en' | 'ar'} locale
   */
  async setLocale(locale) {
    if (!LOADERS[locale]) {
      console.warn(`[i18n] Unknown locale: "${locale}"`);
      return;
    }
    if (locale === this.locale && this._initialized) return;

    await this._loadLocale(locale);

    try {
      await AsyncStorage.setItem(STORAGE_KEY, locale);
    } catch (_) {

    }

    this._listeners.forEach(cb => cb(locale));
  }

  /**
   * @param {string} locale
   */
  async _loadLocale(locale) {
    try {
      const translations = await LOADERS[locale]();
      this._translations = translations;
      this.locale = locale;
      this._applyRTL(locale);
    } catch (err) {
      console.error(`[i18n] Failed to load translations for "${locale}"`, err);
      if (locale !== LANGUAGES.FR) {
        const fallback = await LOADERS[LANGUAGES.FR]();
        this._translations = fallback;
        this.locale = LANGUAGES.FR;
        this._applyRTL(LANGUAGES.FR);
      }
    }
  }

  /**
   * @param {string} locale
   */
  _applyRTL(locale) {
    const shouldBeRTL = RTL_LANGUAGES.has(locale);
    if (I18nManager.isRTL !== shouldBeRTL) {
      I18nManager.forceRTL(shouldBeRTL);
      RNRestart.Restart();
    }
  }


  /**
   *
   * @param {string} key  
   * @param {object} [params] 
   * @returns {string}
   *
   * @example
   * t('common.loading')                        // → 'Chargement...'
   * t('greeting', { name: 'Mohammed' })        // → 'Bonjour, Mohammed!'
   * t('items', { count: 3 })                   // → '3 articles'
   */
  t(key, params = {}) {
    const value = this._resolve(key);

    if (value === undefined) {
      if (__DEV__) console.warn(`[i18n] Missing key: "${key}" (locale: ${this.locale})`);
      return key; 
    }

    if (typeof value === 'object' && value !== null && params.count !== undefined) {
      const plural = params.count === 1 ? value.one : value.other;
      return this._interpolate(plural ?? key, params);
    }

    if (typeof value !== 'string') return key;
    return this._interpolate(value, params);
  }

  /**
   * @param {string} key
   * @returns {any}
   */
  _resolve(key) {
    return key.split('.').reduce((obj, segment) => {
      if (obj === undefined || obj === null) return undefined;
      return obj[segment];
    }, this._translations);
  }

  /**
   * @param {string} template
   * @param {object} params
   * @returns {string}
   */
  _interpolate(template, params) {
    if (!params || Object.keys(params).length === 0) return template;
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) =>
      params[key] !== undefined ? String(params[key]) : `{{${key}}}`
    );
  }


  /** @returns {boolean} */
  get isRTL() {
    return RTL_LANGUAGES.has(this.locale);
  }

  /**
   * @returns {{ flexDirection: 'row' | 'row-reverse' }}
   */
  get rowDirection() {
    return { flexDirection: this.isRTL ? 'row-reverse' : 'row' };
  }

  /**
   * @returns {{ textAlign: 'left' | 'right' }}
   */
  get textAlign() {
    return { textAlign: this.isRTL ? 'right' : 'left' };
  }


  /**
   * @param {(locale: string) => void} callback
   * @returns {() => void}
   */
  subscribe(callback) {
    this._listeners.push(callback);
    return () => {
      this._listeners = this._listeners.filter(cb => cb !== callback);
    };
  }


  /** @returns {string[]} */
  get supportedLocales() {
    return Object.keys(LOADERS);
  }

  /** @returns {string}  */
  get currentLocale() {
    return this.locale;
  }
}

const i18n = new I18n();
export default i18n;

export const t = (key, params) => i18n.t(key, params);