import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {resolveScannerDisplayName, ScannerDisplayNameType} from '../util/scanner-display-name.util';

@Pipe({
  name: 'scannerDisplayName',
  pure: false
})
export class ScannerDisplayNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(value: string, type: ScannerDisplayNameType): string {
    return resolveScannerDisplayName(value, type, key => this.translateService.instant(key));
  }
}
