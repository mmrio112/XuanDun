import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';
import 'moment/locale/zh-cn';
import { currentLanguage, localizedText } from '../util/locale.util';

@Pipe({
  name: 'relativeTime',
  pure: false
})
export class RelativeTimePipe implements PipeTransform {
  transform(value: Date | string | number): string {
    if (!value) { return ''; }
    const locale = currentLanguage() === 'en' ? 'en' : 'zh-cn';
    return `${localizedText('Edited', '编辑于')} ${moment(value).locale(locale).fromNow()}`;
  }
}
