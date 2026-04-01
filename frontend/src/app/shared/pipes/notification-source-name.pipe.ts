import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const NOTIFICATION_SOURCE_KEYS: {[key: string]: string} = {
  AS400: 'common.notificationSources.as400',
  BIT_DEFENDER: 'common.notificationSources.bitdefender',
  AWS: 'common.notificationSources.aws',
  AZURE: 'common.notificationSources.azure',
  OFFICE_365: 'common.notificationSources.office365',
  SOPHOS: 'common.notificationSources.sophos',
  GOOGLE: 'common.notificationSources.google',
  EMAIL_SETTING: 'common.notificationSources.emailSetting',
  ALERTS: 'common.notificationSources.alerts'
};

@Pipe({
  name: 'notificationSourceName',
  pure: false
})
export class NotificationSourceNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(source: string): string {
    if (!source) {
      return '';
    }

    const translationKey = NOTIFICATION_SOURCE_KEYS[source];
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return this.toTitleCase(source.replace(/_/g, ' '));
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
