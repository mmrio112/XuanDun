import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

const LOG_SOURCE_KEYS: {[key: string]: string} = {
  PANEL: 'common.logSources.panel',
  AGENT: 'common.logSources.agent'
};

@Pipe({
  name: 'logSourceName',
  pure: false
})
export class LogSourceNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(source: string): string {
    if (!source) {
      return '';
    }

    const translationKey = LOG_SOURCE_KEYS[source];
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
