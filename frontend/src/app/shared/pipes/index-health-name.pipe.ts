import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const INDEX_HEALTH_KEYS: {[key: string]: string} = {
  green: 'appManagement.indexManagement.healthValues.green',
  yellow: 'appManagement.indexManagement.healthValues.yellow',
  red: 'appManagement.indexManagement.healthValues.red',
  unknown: 'common.unknown'
};

@Pipe({
  name: 'indexHealthName',
  pure: false
})
export class IndexHealthNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(health: string): string {
    if (!health) {
      return '';
    }

    const normalized = health.toLowerCase();
    const translationKey = INDEX_HEALTH_KEYS[normalized];
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return this.toTitleCase(health);
  }

  private toTitleCase(value: string): string {
    return value
      .split(/(\s+)/)
      .map(part => {
        if (/^\s+$/.test(part) || /^[A-Z0-9]+$/.test(part)) {
          return part;
        }

        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
      })
      .join('');
  }
}
