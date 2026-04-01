import {DOCUMENT} from '@angular/common';
import {Inject, Injectable} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {LocalStorageService} from 'ngx-webstorage';

export type AppLanguageKey = 'zh' | 'en';

@Injectable({providedIn: 'root'})
export class AppLanguageService {
  static readonly STORAGE_KEY = 'utmstack.language';
  static readonly COOKIE_KEY = 'NG_TRANSLATE_LANG_KEY';
  static readonly DEFAULT_LANGUAGE: AppLanguageKey = 'zh';
  static readonly FALLBACK_LANGUAGE: AppLanguageKey = 'en';

  constructor(private translateService: TranslateService,
              private localStorageService: LocalStorageService,
              @Inject(DOCUMENT) private document: Document) {
  }

  init(): AppLanguageKey {
    this.translateService.setDefaultLang(AppLanguageService.FALLBACK_LANGUAGE);
    const stored = this.getStoredLanguage();
    return this.applyLanguage(stored || AppLanguageService.DEFAULT_LANGUAGE, false);
  }

  applyLanguage(language?: string | null, persist = true): AppLanguageKey {
    const normalized = this.normalize(language);
    if (persist) {
      this.localStorageService.store(AppLanguageService.STORAGE_KEY, normalized);
    }
    this.syncLanguageCookie(normalized);
    this.translateService.use(normalized);
    if (this.document && this.document.documentElement) {
      this.document.documentElement.lang = this.toLocale(normalized);
    }
    this.updateDocumentTitle();
    return normalized;
  }

  syncWithUser(language?: string | null): AppLanguageKey {
    return this.applyLanguage(language || AppLanguageService.DEFAULT_LANGUAGE);
  }

  getCurrentLanguage(): AppLanguageKey {
    return this.normalize(this.translateService.currentLang || this.getStoredLanguage() || AppLanguageService.DEFAULT_LANGUAGE);
  }

  getStoredLanguage(): AppLanguageKey | null {
    const stored = this.localStorageService.retrieve(AppLanguageService.STORAGE_KEY);
    return typeof stored === 'string' ? this.normalize(stored) : null;
  }

  getLocale(language: AppLanguageKey = this.getCurrentLanguage()): string {
    return language === 'en' ? 'en-US' : 'zh-CN';
  }

  private normalize(language?: string | null): AppLanguageKey {
    const normalized = (language || '').toLowerCase();
    return normalized.startsWith('en') ? 'en' : 'zh';
  }

  private toLocale(language: AppLanguageKey): string {
    return language === 'en' ? 'en-US' : 'zh-CN';
  }

  private syncLanguageCookie(language: AppLanguageKey): void {
    if (!this.document) {
      return;
    }

    const expires = new Date();
    expires.setFullYear(expires.getFullYear() + 1);
    this.document.cookie = `${AppLanguageService.COOKIE_KEY}=${language}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;
  }

  private updateDocumentTitle(): void {
    if (!this.document) {
      return;
    }
    this.translateService.get('common.appTitle').subscribe(title => {
      this.document.title = title;
    });
  }
}
