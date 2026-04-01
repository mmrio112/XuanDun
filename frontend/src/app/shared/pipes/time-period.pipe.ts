import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Pipe({
  name: 'timePeriod',
  pure: false
})
export class TimePeriodPipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(value: string): string {
    if (!value) {
      return value;
    }
    // Match different time formats
    const match = value.match(/^now-(\d+)([smhdwy])$/i);
    if (match) {
      const amount = parseInt(match[1], 10);
      const unit = this.resolveUnit(match[2].toLowerCase());
      const prefix = this.translateService.instant('timeFilter.last');
      if (this.isChinese()) {
        return `${prefix} ${amount} ${unit}`;
      }
      return `${prefix} ${amount} ${amount === 1 ? unit : `${unit}s`}`;
    }

    return value;  // If no match, return the original value
  }

  private resolveUnit(unit: string): string {
    switch (unit) {
      case 's':
        return this.translateService.instant('timeFilter.unit.second');
      case 'm':
        return this.translateService.instant('timeFilter.unit.minute');
      case 'h':
        return this.translateService.instant('timeFilter.unit.hour');
      case 'd':
        return this.translateService.instant('timeFilter.unit.day');
      case 'w':
        return this.translateService.instant('timeFilter.unit.week');
      case 'y':
        return this.translateService.instant('timeFilter.unit.year');
      default:
        return this.translateService.instant('timeFilter.unit.day');
    }
  }

  private isChinese(): boolean {
    const language = (this.translateService.currentLang || this.translateService.defaultLang || '').toLowerCase();
    return language.startsWith('zh');
  }
}
