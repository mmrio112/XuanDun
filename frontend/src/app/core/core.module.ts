import {DatePipe, registerLocaleData} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import locale from '@angular/common/locales/en';
import localeZh from '@angular/common/locales/zh';
import {LOCALE_ID, NgModule} from '@angular/core';
import {Title} from '@angular/platform-browser';

@NgModule({
  imports: [HttpClientModule],
  exports: [],
  declarations: [],
  providers: [
    Title,
    {
      provide: LOCALE_ID,
      useValue: 'zh-CN'
    },
    DatePipe
  ]
})
export class UtmstackCoreModule {
  constructor() {
    registerLocaleData(locale);
    registerLocaleData(localeZh);
  }
}
