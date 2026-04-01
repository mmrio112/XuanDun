import {Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges} from '@angular/core';
import {getValueFromPropertyPath} from '../../../../../shared/util/get-value-object-from-property-path.util';
import {replaceBreakLine} from '../../../../../shared/util/string-util';
import {createAccessMaskCodes} from '../../const/file-acces-mask.constant';
import {FileFieldEnum} from '../../enum/file-field.enum';
import {FileAccessMaskCodeType} from '../../types/file-access-mask-code.type';
import {TranslateService} from '@ngx-translate/core';
import {Subject} from 'rxjs';
import {takeUntil} from 'rxjs/operators';

@Component({
  selector: 'app-file-access-mask',
  templateUrl: './file-access-mask.component.html',
  styleUrls: ['./file-access-mask.component.scss']
})
export class FileAccessMaskComponent implements OnInit, OnChanges, OnDestroy {
  @Input() file: any;
  fileFieldEnum = FileFieldEnum;
  accessMasksCodes: FileAccessMaskCodeType[] = [];
  access: FileAccessMaskCodeType | null = null;
  private destroy$ = new Subject<void>();

  constructor(private translateService: TranslateService) {
  }

  ngOnInit() {
    this.refreshAccess();
    this.translateService.onLangChange
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.refreshAccess());
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.file) {
      this.refreshAccess();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  convertDescToHtml(): string {
    return this.access && this.access.description ? replaceBreakLine(this.access.description) : '';
  }

  private refreshAccess() {
    this.accessMasksCodes = createAccessMaskCodes();
    const accessMask = getValueFromPropertyPath(this.file, this.fileFieldEnum.FILE_ACCESS_MASK_FIELD, null);
    this.access = accessMask ? this.accessMasksCodes.find(value => value.hex === accessMask) || null : null;
  }
}
