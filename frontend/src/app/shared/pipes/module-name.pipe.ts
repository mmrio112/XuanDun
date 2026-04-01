import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Pipe({
  name: 'appModuleName',
  pure: false
})
export class AppModuleNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(moduleName: string, fallback = ''): string {
    if (!moduleName) {
      return fallback;
    }

    const key = `appModule.prettyNames.${moduleName}`;
    const translated = this.translateService.instant(key);
    return translated === key ? (fallback || moduleName) : translated;
  }
}
