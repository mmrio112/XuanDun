import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Pipe({
  name: 'refreshIntervalLabel',
  pure: false
})
export class RefreshIntervalLabelPipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(interval: { labelKey?: string, time?: string } | string): string {
    if (!interval) {
      return '';
    }

    const key = typeof interval === 'string'
      ? interval
      : (interval.labelKey || interval.time || '');

    if (!key) {
      return '';
    }

    const translated = this.translateService.instant(key);
    return translated !== key ? translated : key;
  }
}
