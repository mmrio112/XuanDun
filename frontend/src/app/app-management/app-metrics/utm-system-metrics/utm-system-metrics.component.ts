import {Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {UtmDateFormatEnum} from '../../../shared/enums/utm-date-format.enum';

@Component({
  selector: 'app-utm-system-metrics',
  templateUrl: './utm-system-metrics.component.html',
  styleUrls: ['./utm-system-metrics.component.scss']
})
export class UtmSystemMetricsComponent implements OnInit {
  /**
   * object containing thread related metrics
   */
  @Input() systemMetrics: {};

  /**
   * boolean field saying if the metrics are in the process of being updated
   */
  @Input() updating: boolean;
  utmFormatDateEnum = UtmDateFormatEnum;

  constructor(private translateService: TranslateService) {
  }

  convertMillisecondsToDuration(ms) {
    const isChinese = (this.translateService.currentLang || this.translateService.defaultLang || '').toLowerCase().startsWith('zh');
    const times = {
      year: 31557600000,
      month: 2629746000,
      day: 86400000,
      hour: 3600000,
      minute: 60000,
      second: 1000
    };
    let timeString = '';
    for (const key in times) {
      if (Math.floor(ms / times[key]) > 0) {
        const amount = Math.floor(ms / times[key]);
        const unit = this.translateService.instant(`common.${key}`).toLowerCase();
        timeString += `${amount} ${isChinese ? this.translateService.instant(`common.${key}`) : (amount > 1 ? `${unit}s` : unit)} `;
        ms = ms - times[key] * amount;
      }
    }
    return timeString;
  }

  ngOnInit(): void {
  }
}
