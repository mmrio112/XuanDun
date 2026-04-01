import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {TranslateService} from '@ngx-translate/core';
import {BucketTermsType} from '../../../../../shared/chart/types/metric/bucket-terms.type';
import {MetricAggregationType} from '../../../../../shared/chart/types/metric/metric-aggregation.type';
import {SortByType} from '../../../../../shared/types/sort-by.type';
import {InputClassResolve} from '../../../../../shared/util/input-class-resolve';
import {MetricDataBehavior} from '../../shared/behaviors/metric-data.behavior';
import {getErrorCountForm} from '../../shared/functions/form-error-count';

@Component({
  selector: 'app-bucket-terms',
  templateUrl: './bucket-terms.component.html',
  styleUrls: ['./bucket-terms.component.scss']
})
export class BucketTermsComponent implements OnInit {
  @Input() mode: string;
  @Input() terms: BucketTermsType;
  @Output() termBucketChange = new EventEmitter<BucketTermsType>();
  @Output() errorsCount = new EventEmitter<number>();
  fields: SortByType[] = [];
  sort: { name: string, value: boolean }[] = [
    {name: 'graphicBuilder.chartBuilder.bucketTerms.sort.ascending', value: true},
    {name: 'graphicBuilder.chartBuilder.bucketTerms.sort.descending', value: false}];
  formBucketTerms: FormGroup;
  private metrics: MetricAggregationType[] = [];

  constructor(private metricDataBehavior: MetricDataBehavior,
              private fb: FormBuilder,
              public inputClass: InputClassResolve,
              private translateService: TranslateService) {
    this.metricDataBehavior.$metric.subscribe(m => {
      this.metrics = m;
      this.loadFieldSort(m);
    });
    this.translateService.onLangChange.subscribe(() => {
      if (this.metrics.length > 0) {
        this.loadFieldSort(this.metrics);
      }
    });
  }

  ngOnInit() {
    this.initFormBucketTerms();
    if (this.mode === 'edit') {
      this.formBucketTerms.patchValue(this.terms);
    }
    this.termBucketChange.emit(this.formBucketTerms.value);
    this.formBucketTerms.valueChanges.subscribe(() => {
      this.termBucketChange.emit(this.formBucketTerms.value);
      this.errorsCount.emit(this.countErrors());
    });
  }

  initFormBucketTerms() {
    this.formBucketTerms = this.fb.group({
      sortBy: [this.fields[0].field],
      asc: [false],
      size: [5, Validators.required],
    });
  }

  loadFieldSort(metrics: MetricAggregationType[]) {
    this.fields = [];
    for (const metric of metrics) {
      const aggregationLabel = this.translateService.instant(
        `graphicBuilder.chartBuilder.aggregations.${this.resolveAggregationKey(metric.aggregation)}`
      );
      this.fields.push(
        {
          field: (metric.aggregation === 'COUNT' ? '_count' : metric.id).toString(),
          fieldName: this.translateService.instant('graphicBuilder.chartBuilder.bucketTerms.field.metric', {
            aggregation: aggregationLabel,
            field: metric.aggregation === 'COUNT' ? '_count' : metric.field
          })
        });
    }
    this.fields.push({
      field: '_key',
      fieldName: this.translateService.instant('graphicBuilder.chartBuilder.bucketTerms.field.alphabetical')
    });
  }

  countErrors(): number {
    return getErrorCountForm(this.formBucketTerms);
  }

  private resolveAggregationKey(aggregation: string): string {
    switch (aggregation) {
      case 'AVERAGE':
        return 'average';
      case 'COUNT':
        return 'count';
      case 'MAX':
        return 'max';
      case 'MEDIAN':
        return 'median';
      case 'MIN':
        return 'min';
      case 'SUM':
        return 'sum';
      case 'TOP_HIT':
        return 'topHit';
      case 'UNIQUE_COUNT':
        return 'uniqueCount';
      case 'TERMS':
        return 'terms';
      case 'DATE_HISTOGRAM':
        return 'dateHistogram';
      default:
        return aggregation ? aggregation.toLowerCase() : '';
    }
  }
}
