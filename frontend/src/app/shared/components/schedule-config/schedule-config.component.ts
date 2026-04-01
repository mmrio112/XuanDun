import {Component, EventEmitter, forwardRef, Input, OnInit, Output} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {ScheduleConfig} from "./schedule-config.validator";

interface ScheduleDayOption {
  number: number;
  labelKey: string;
  shortLabelKey: string;
}

@Component({
  selector: 'app-utm-schedule-config',
  templateUrl: './schedule-config.component.html',
  styleUrls: ['./schedule-config.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ScheduleConfigComponent),
      multi: true
    }
  ]
})
export class ScheduleConfigComponent implements OnInit {
  @Input() initialConfig: ScheduleConfig = {
    days: [],
    startTime: { hour: 0, minute: 0 },
    endTime: { hour: 23, minute: 59 }
  };
  @Output() scheduleChange = new EventEmitter<ScheduleConfig>();

  days: ScheduleDayOption[] = [
    { number: 1, labelKey: 'scheduleConfig.days.monday', shortLabelKey: 'common.weekDaysShort.mon' },
    { number: 2, labelKey: 'scheduleConfig.days.tuesday', shortLabelKey: 'common.weekDaysShort.tue' },
    { number: 3, labelKey: 'scheduleConfig.days.wednesday', shortLabelKey: 'common.weekDaysShort.wed' },
    { number: 4, labelKey: 'scheduleConfig.days.thursday', shortLabelKey: 'common.weekDaysShort.thu' },
    { number: 5, labelKey: 'scheduleConfig.days.friday', shortLabelKey: 'common.weekDaysShort.fri' },
    { number: 6, labelKey: 'scheduleConfig.days.saturday', shortLabelKey: 'common.weekDaysShort.sat' },
    { number: 0, labelKey: 'scheduleConfig.days.sunday', shortLabelKey: 'common.weekDaysShort.sun' }
  ];

  config: ScheduleConfig = { ...this.initialConfig };

  private onChange: (value: ScheduleConfig) => void = () => {};
  private onTouched: () => void = () => {};

  ngOnInit() {
    this.config = { ...this.initialConfig };
  }

  writeValue(value: ScheduleConfig | string): void {
    if (value) {
      let parsedValue: ScheduleConfig;

      if (typeof value === 'string') {
        parsedValue = JSON.parse(value);
      } else {
        parsedValue = value;
      }

      this.config = {
        days: parsedValue.days && parsedValue.days.length > 0 ? [...parsedValue.days] : [],
        startTime: typeof parsedValue.startTime === 'string'
          ? this.parseTimeString(parsedValue.startTime)
          : parsedValue.startTime || { hour: 0, minute: 0 },
        endTime: typeof parsedValue.endTime === 'string'
          ? this.parseTimeString(parsedValue.endTime)
          : parsedValue.endTime || { hour: 23, minute: 59 }
      };
    }
  }


  registerOnChange(fn: (value: ScheduleConfig) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {

  }

  private emitChange() {
    const newConfig = { ...this.config };
    this.scheduleChange.emit(newConfig);
    this.onChange({
      days: newConfig.days,
      startTime: this.formatTime(newConfig.startTime),
      endTime: this.formatTime(newConfig.endTime)
    });
    this.onTouched();
  }

  getSelectedDays(): ScheduleDayOption[] {
    return this.days.filter(day => this.config.days.includes(day.number));
  }


  toggleDay(dayNumber: number) {
    const index = this.config.days.indexOf(dayNumber);
    if (index > -1) {
      this.config.days.splice(index, 1);
    } else {
      this.config.days.push(dayNumber);
    }
    this.config.days.sort();
    this.emitChange();
  }

  isDaySelected(dayNumber: number): boolean {
    return this.config.days.includes(dayNumber);
  }

  onTimeChange() {
    this.emitChange();
  }

  formatTime(time: any): string {
    if (!time) { return ''; }
    const h = time.hour.toString().padStart(2, '0');
    const m = time.minute.toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  private parseTimeString(timeStr: string): {hour: number, minute: number} {
    const [h, m] = timeStr.split(':').map(Number);
    return { hour: h, minute: m };
  }


}
