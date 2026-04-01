import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const NOTIFICATION_TYPE_KEYS: {[key: string]: string} = {
  ERROR: 'common.notificationTypes.error',
  INFO: 'common.notificationTypes.info',
  WARN: 'common.notificationTypes.warning',
  WARNING: 'common.notificationTypes.warning'
};

@Pipe({
  name: 'notificationTypeName',
  pure: false
})
export class NotificationTypeNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(type: string): string {
    if (!type) {
      return '';
    }

    const translationKey = NOTIFICATION_TYPE_KEYS[type];
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return this.toTitleCase(type);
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
