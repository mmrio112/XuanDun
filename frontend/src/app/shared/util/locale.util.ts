import {AppLanguageKey, AppLanguageService} from '../services/language/app-language.service';

export function currentLanguage(): AppLanguageKey {
  try {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(AppLanguageService.STORAGE_KEY) : null;
    const documentLang = typeof document !== 'undefined' && document.documentElement ? document.documentElement.lang : '';
    const locale = (stored || documentLang || '').toLowerCase();
    return locale.startsWith('en') ? 'en' : 'zh';
  } catch {
    return AppLanguageService.DEFAULT_LANGUAGE;
  }
}

export function isChineseLocale(): boolean {
  return currentLanguage() === 'zh';
}

export function localizedText(enText: string, zhText: string): string {
  return currentLanguage() === 'en' ? enText : zhText;
}
