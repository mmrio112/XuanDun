import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Pipe({
  name: 'alertTagName',
  pure: false
})
export class AlertTagNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(tagName: string): string {
    if (!tagName) {
      return '';
    }

    if (tagName === 'False positive') {
      const key = 'alert.tags.falsePositive';
      const translated = this.translateService.instant(key);
      return translated === key ? tagName : translated;
    }

    return tagName;
  }
}
