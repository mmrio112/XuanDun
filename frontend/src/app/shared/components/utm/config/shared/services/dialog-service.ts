import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {TranslateService} from '@ngx-translate/core';

@Injectable()
export class DialogService {
  constructor(private translateService: TranslateService) {
  }

  private translateOrOriginal(value: string): string {
    const translated = this.translateService.instant(value);
    return translated === value ? value : translated;
  }

  confirm(message?: string): Observable<boolean> {
    const confirmation = window.confirm(this.translateOrOriginal(message || 'common.areYouSure'));
    return of(confirmation);
  }
}
