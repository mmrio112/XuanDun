import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const INDEX_STATUS_KEYS: {[key: string]: string} = {
  open: 'appManagement.indexManagement.statusValues.open',
  close: 'appManagement.indexManagement.statusValues.closed',
  closed: 'appManagement.indexManagement.statusValues.closed'
};

@Pipe({
  name: 'indexStatusName',
  pure: false
})
export class IndexStatusNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(status: string): string {
    if (!status) {
      return '';
    }

    const normalized = status.toLowerCase();
    const translationKey = INDEX_STATUS_KEYS[normalized];
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return this.toTitleCase(status);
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
