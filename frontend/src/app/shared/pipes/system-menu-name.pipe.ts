import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {IMenu} from '../types/menu/menu.model';

@Pipe({
  name: 'systemMenuName',
  pure: false
})
export class SystemMenuNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(menu: IMenu | string): string {
    const rawName = typeof menu === 'string' ? menu : menu && menu.name;
    if (!rawName) {
      return '';
    }

    if (rawName === 'SOAR') {
      return rawName;
    }

    const translationKey = this.toTranslationKey(rawName);
    const translated = this.translateService.instant(translationKey);
    if (translated !== translationKey) {
      return translated;
    }

    return this.toTitleCase(rawName);
  }

  private toTranslationKey(value: string): string {
    const normalized = value
      .replace(/[^a-zA-Z0-9]+/g, ' ')
      .trim();

    if (!normalized) {
      return 'common.menuNames.';
    }

    const parts = normalized.split(/\s+/);
    const camelCaseKey = parts
      .map((part, index) => {
        const lowerPart = part.toLowerCase();
        if (index === 0) {
          return lowerPart;
        }

        return lowerPart.charAt(0).toUpperCase() + lowerPart.slice(1);
      })
      .join('');

    return `common.menuNames.${camelCaseKey}`;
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
