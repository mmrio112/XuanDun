import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {normalizeModuleConfigTranslationSegment} from './module-config-translation.util';

@Pipe({
  name: 'appModuleConfigDescription',
  pure: false
})
export class AppModuleConfigDescriptionPipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(confKey: string, fallback = ''): string {
    if (!confKey) {
      return fallback || '';
    }

    const normalizedKey = normalizeModuleConfigTranslationSegment(confKey);
    if (!normalizedKey) {
      return fallback || '';
    }

    const key = `appModule.config.fields.${normalizedKey}.description`;
    const translated = this.translateService.instant(key);
    return translated === key ? (fallback || '') : translated;
  }
}
