import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const MODULE_CATEGORY_KEYS: {[key: string]: string} = {
  'Agents & Syslog': 'appModule.categories.agentsSyslog',
  AI: 'appModule.categories.ai',
  Antivirus: 'appModule.categories.antivirus',
  Cloud: 'appModule.categories.cloud',
  Database: 'appModule.categories.database',
  Device: 'appModule.categories.device',
  DEVICE: 'appModule.categories.device',
  Network: 'appModule.categories.network',
  Other: 'appModule.categories.other',
  Proxy: 'appModule.categories.proxy',
  'UTMStack Modules': 'appModule.categories.utmstackModules',
  'Web Server': 'appModule.categories.webServer',
  XDR: 'appModule.categories.xdr'
};

@Pipe({
  name: 'appModuleCategory',
  pure: false
})
export class AppModuleCategoryPipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(category: string): string {
    if (!category) {
      return '';
    }

    const translationKey = MODULE_CATEGORY_KEYS[category];
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return this.toTitleCase(category);
  }

  private toTitleCase(value: string): string {
    return value
      .split(/(\s+)/)
      .map(part => {
        if (/^\s+$/.test(part) || /^[A-Z0-9&]+$/.test(part)) {
          return part;
        }

        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
      })
      .join('');
  }
}
