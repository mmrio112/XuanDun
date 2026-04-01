import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const MODULE_CHECK_MESSAGE_KEYS: {[key: string]: string} = {
  'Windows events are not being logged': 'appModule.checks.messages.windowsEventsNotLogged'
};

@Pipe({
  name: 'appModuleCheckMessage',
  pure: false
})
export class AppModuleCheckMessagePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(message: string): string {
    if (!message) {
      return '';
    }

    const directTranslation = this.translateService.instant(message);
    if (directTranslation !== message) {
      return directTranslation;
    }

    const translationKey = MODULE_CHECK_MESSAGE_KEYS[message];
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return message;
  }
}
