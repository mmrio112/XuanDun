import {Injectable} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {TimeFrequency} from '../../../shared/components/utm-cp-cron-editor/models/time-frequency';

@Injectable({
  providedIn: 'root'
})

export class CronDescriptionGeneratorService {

  private static dayOfWeekMap: Record<string, string> = {
    '0': 'Sunday',
    '1': 'Monday',
    '2': 'Tuesday',
    '3': 'Wednesday',
    '4': 'Thursday',
    '5': 'Friday',
    '6': 'Saturday'
  };

  private static monthMap: Record<string, string> = {
    '1': 'January',
    '2': 'February',
    '3': 'March',
    '4': 'April',
    '5': 'May',
    '6': 'June',
    '7': 'July',
    '8': 'August',
    '9': 'September',
    '10': 'October',
    '11': 'November',
    '12': 'December'
  };

  private cronFields: any;
  private timeFrequency: TimeFrequency;
  private frequency: string;


  constructor(private translateService: TranslateService) {
  }

  private mapDayOfWeek(dayOfWeek: string): string {
    const dayName = CronDescriptionGeneratorService.dayOfWeekMap[dayOfWeek];
    return dayName ? this.translateService.instant(`scheduleConfig.days.${dayName.toLowerCase()}`) : dayOfWeek;
  }

  private mapMonth(month: string): string {
    const monthName = CronDescriptionGeneratorService.monthMap[month];
    return monthName ? this.translateService.instant(`cronEditor.months.${monthName.toLowerCase()}`) : month;
  }

  private checkCronString(cronString: string) {
    const fields = cronString.split(' ');

    if (fields.length !== 6) {
      throw new Error('Invalid cron');
    }

    this.cronFields = {
      seconds: fields[0],
      minutes: fields[1],
      hours: fields[2],
      dayOfMonth: fields[3],
      month: fields[4],
      dayOfWeek: fields[5]
    };

    if (fields[3] !== '*') {
      const day = fields[3].split('*/');
      if (Number(day[1])) {
        this.timeFrequency = TimeFrequency.Daily;
        this.frequency = day[1];
      }
    }

    if (fields[4] !== '*') {
      if (Number(fields[4])) {
        this.timeFrequency = TimeFrequency.Yearly;
        this.frequency = fields[4];
      } else {
        const day = fields[4].split('*/');
        if (Number(day[1])) {
          this.timeFrequency = TimeFrequency.Monthly;
          this.frequency = day[1];
        }
      }
    }

    if (fields[5] !== '*') {
      if (Number(fields[5]) || fields[5].split(',').length > 0) {
        this.timeFrequency = TimeFrequency.Weekly;
      }
    }

  }

  public getDescription(cronString: string): string {

    this.checkCronString(cronString);
    return this.getResults();

  }

  getHour() {
    if (this.cronFields.minutes === '*') {
      return this.translateService.instant('compliance.cronDescription.everyMinute');
    } else if (this.cronFields.minutes !== '*' && this.cronFields.hours !== '*') {
      return this.translateService.instant('compliance.cronDescription.atTime', {
        time: `${this.cronFields.hours}:${this.cronFields.minutes}`
      });
    } else {
      return '';
    }
  }

  getDaysOfWeek() {
    if (this.cronFields.dayOfWeek === '*') {
      return '';
    } else if (Number(this.cronFields.dayOfWeek)) {
      return this.mapDayOfWeek(this.cronFields.dayOfWeek);
    } else {
      const days = this.cronFields.dayOfWeek.split(',');
      const separator = this.translateService.currentLang && this.translateService.currentLang.startsWith('zh') ? '、' : ', ';
      return days.map((day: string) => this.mapDayOfWeek(day)).join(separator);
    }
  }
  private getResults() {
    const hours = this.getHour();
    const time = hours ? ` ${hours}` : '';

    if (this.timeFrequency === TimeFrequency.Daily || this.timeFrequency === TimeFrequency.Monthly) {
      const unitKey = this.timeFrequency === TimeFrequency.Daily
        ? (Number(this.frequency) > 1 ? 'days' : 'day')
        : (Number(this.frequency) > 1 ? 'months' : 'month');
      const unit = this.translateService.instant(`compliance.cronDescription.units.${unitKey}`);
      return this.translateService.instant('compliance.cronDescription.runsEvery', {
        frequency: this.frequency,
        unit,
        time
      });

    } else if (this.timeFrequency === TimeFrequency.Weekly) {
      return this.translateService.instant('compliance.cronDescription.runsWeekly', {
        days: this.getDaysOfWeek(),
        time
      });
    } else {
      return this.translateService.instant('compliance.cronDescription.runsYearly', {
        month: this.mapMonth(this.cronFields.month),
        time
      });
    }
  }

}
