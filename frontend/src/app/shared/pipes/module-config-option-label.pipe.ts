import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {normalizeModuleConfigTranslationSegment} from './module-config-translation.util';

@Pipe({
  name: 'appModuleConfigOptionLabel',
  pure: false
})
export class AppModuleConfigOptionLabelPipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(optionValue: string, confKey: string, fallback = ''): string {
    if (!confKey || !optionValue) {
      return fallback || optionValue || '';
    }

    const normalizedKey = normalizeModuleConfigTranslationSegment(confKey);
    const normalizedOption = normalizeModuleConfigTranslationSegment(optionValue);
    if (!normalizedKey || !normalizedOption) {
      return fallback || optionValue;
    }

    const key = `appModule.config.options.${normalizedKey}.${normalizedOption}`;
    const translated = this.translateService.instant(key);
    return translated === key ? (fallback || optionValue) : translated;
  }
}
