import {Component, EventEmitter, OnDestroy, OnInit, Output} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {Subject} from 'rxjs';
import {takeUntil} from 'rxjs/operators';
import {ElasticOperatorsEnum} from '../../../../../../shared/enums/elastic-operators.enum';
import {ElasticFilterType} from '../../../../../../shared/types/filter/elastic-filter.type';
import {UtmFieldType} from '../../../../../../shared/types/table/utm-field.type';
import {createAccessMaskCodes} from '../../../const/file-acces-mask.constant';
import {FILE_FILTER_FIELDS} from '../../../const/file-field.constant';
import {FileFieldEnum} from '../../../enum/file-field.enum';
import {FileAccessMaskCodeType} from '../../../types/file-access-mask-code.type';

@Component({
  selector: 'app-file-filter',
  templateUrl: './file-filter.component.html',
  styleUrls: ['./file-filter.component.scss']
})
export class FileFilterComponent implements OnInit, OnDestroy {
  fieldFilters: UtmFieldType[] = FILE_FILTER_FIELDS;
  accesses: FileAccessMaskCodeType[] = [];
  @Output() filterChange = new EventEmitter<ElasticFilterType>();
  @Output() filterReset = new EventEmitter<boolean>();
  access: string[] = [];
  fileFieldEnum = FileFieldEnum;
  private destroy$ = new Subject<void>();

  constructor(private translateService: TranslateService) {
  }

  ngOnInit() {
    this.refreshAccesses();
    this.translateService.onLangChange
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.refreshAccesses());
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  resetAllFilters() {
    this.filterReset.emit(true);
  }

  onFileSearch($event: string) {
    const filter: ElasticFilterType = {
      field: 'logx.wineventlog.*',
      operator: ElasticOperatorsEnum.IS_IN_FIELD,
      value: $event
    };
    this.filterChange.emit(filter);
  }

  onFilterGenericChange($event: ElasticFilterType) {
    this.filterChange.emit($event);
  }

  onAccessChange($event: any[]) {
    const selectedValues = Array.isArray($event) ? $event : [];
    const hexs = selectedValues.map(value => typeof value === 'string' ? value : value && value.hex ? value.hex : value);
    const filterAcction: ElasticFilterType = {
      field: this.fileFieldEnum.FILE_ACCESS_MASK_FIELD,
      operator: ElasticOperatorsEnum.IS_ONE_OF,
      value: hexs.length ? hexs : null
    };
    this.filterChange.emit(filterAcction);
  }

  private refreshAccesses() {
    this.accesses = createAccessMaskCodes();
  }
}
