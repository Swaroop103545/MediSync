import { useAppDispatch, useAppSelector } from '../store';
import { AppLanguage, setLanguage } from '../store/devSlice';
import { TRANSLATIONS, Translations } from './translations';

export const useTranslation = () => {
  const dispatch = useAppDispatch();
  const currentLanguage: AppLanguage = useAppSelector((state) => state.dev.language) ?? 'en';
  const strings: Translations = TRANSLATIONS[currentLanguage] ?? TRANSLATIONS.en;

  const changeLanguage = (lang: AppLanguage) => {
    dispatch(setLanguage(lang));
  };

  /**
   * Helper to pick localized string from an object with { en, te, hi } or fallback to en
   */
  const localize = (obj?: { en?: string; te?: string; hi?: string } | null, fallback = ''): string => {
    if (!obj) return fallback;
    if (currentLanguage === 'te' && obj.te) return obj.te;
    if (currentLanguage === 'hi' && obj.hi) return obj.hi;
    return obj.en ?? fallback;
  };

  return {
    language: currentLanguage,
    t: strings,
    changeLanguage,
    localize,
    isTelugu: currentLanguage === 'te',
    isHindi: currentLanguage === 'hi',
    isEnglish: currentLanguage === 'en',
  };
};
