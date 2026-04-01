import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {normalizeModuleConfigTranslationSegment} from './module-config-translation.util';

@Pipe({
  name: 'appModuleConfigLabel',
  pure: false
})
export class AppModuleConfigLabelPipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(confKey: string, fallback = ''): string {
    if (!confKey) {
      return fallback || '';
    }

    const normalizedKey = normalizeModuleConfigTranslationSegment(confKey);
    if (!normalizedKey) {
      return fallback || confKey;
    }

    const key = `appModule.config.fields.${normalizedKey}.label`;
    const translated = this.translateService.instant(key);
    return translated === key ? (fallback || confKey) : translated;
  }
}
