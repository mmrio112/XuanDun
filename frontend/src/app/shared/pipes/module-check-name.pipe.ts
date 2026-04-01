import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const MODULE_CHECK_NAME_KEYS: {[key: string]: string} = {
  'Windows events verification': 'appModule.checks.items.windowsEventsVerification'
};

@Pipe({
  name: 'appModuleCheckName',
  pure: false
})
export class AppModuleCheckNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(checkName: string): string {
    if (!checkName) {
      return '';
    }

    const translationKey = MODULE_CHECK_NAME_KEYS[checkName];
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return checkName;
  }
}
