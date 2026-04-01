import {MetricAggregationType} from '../../../../../shared/chart/types/metric/metric-aggregation.type';
import {VisualizationType} from '../../../../../shared/chart/types/visualization.type';
import {AppLanguageService} from '../../../../../shared/services/language/app-language.service';

const METRIC_LABELS: Record<string, {en: string; zh: string}> = {
  average: {en: 'Average', zh: '平均值'},
  count: {en: 'Count', zh: '计数'},
  max: {en: 'Max', zh: '最大值'},
  median: {en: 'Median', zh: '中位数'},
  min: {en: 'Min', zh: '最小值'},
  sum: {en: 'Sum', zh: '求和'},
  topHit: {en: 'Top hit', zh: '最高命中'},
  uniqueCount: {en: 'Unique count', zh: '唯一计数'},
  terms: {en: 'Terms', zh: '词项'},
  dateHistogram: {en: 'Date histogram', zh: '日期直方图'}
};

function currentLanguage(): 'en' | 'zh' {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem(AppLanguageService.STORAGE_KEY);
    const htmlLang = window.document && window.document.documentElement
      ? window.document.documentElement.lang
      : '';
    const normalized = ((stored || htmlLang || '').toLowerCase());
    if (normalized.startsWith('en')) {
      return 'en';
    }
  }
  return 'zh';
}

function translateMetricAggregation(aggregation: string): string {
  const key = resolveAggregationKey(aggregation);
  const language = currentLanguage();
  return METRIC_LABELS[key] ? METRIC_LABELS[key][language] : aggregation;
}

function resolveAggregationKey(aggregation: string): string {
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
      return aggregation ? aggregation.toLowerCase() : 'count';
  }
}

/**
 * Return label from metric
 * @param metricId ID of metric
 * @param visualization Visualization object
 */
export function extractMetricLabel(metricId: number | string, visualization: VisualizationType): string {
  const index = visualization.aggregationType.metrics.findIndex(v =>
    Number(v.id) === Number(metricId));
  if (visualization.aggregationType.metrics[index]) {
    return getMetricLabelByIndex(index, visualization);
  }
}


export function extractLabelFromMetric(metricId: number | string, metrics: MetricAggregationType[]): string {
  const index = metrics.findIndex(v =>
    Number(v.id) === Number(metricId));
  if (metrics[index]) {
    return getMetricLabelByIndexFromMetric(index, metrics);
  }
}

export function getMetricLabelByIndexFromMetric(index: number, metrics: MetricAggregationType[]): string {
  return metrics[index].customLabel === '' ?
    (translateMetricAggregation(metrics[index].aggregation) +
      ' ' + (metrics[index].aggregation === 'COUNT' ?
        '(' + metrics[index].id + ')' :
        '(' + metrics[index].field + ')')) :
    metrics[index].customLabel;
}

/**
 * Return label for a bucket, if there any bucket and custom label is not empty return custom label
 * else return metric name on field
 * @param index Index of bucket
 * @param visualization Visualization object
 */
export function getBucketLabel(index: number, visualization: VisualizationType): string {
  if (visualization.aggregationType.bucket) {
    return visualization.aggregationType.bucket.customLabel === '' ?
      (translateMetricAggregation(visualization.aggregationType.bucket.aggregation) +
        '(' + visualization.aggregationType.bucket.field + ')') :
      visualization.aggregationType.bucket.customLabel;
  } else {
    return getMetricLabelByIndex(index, visualization);
  }
}

/**
 * Return metric or bucket label based in index and visualization object depending of custom label
 * of metric or bucket
 * @param index Index of bucket or metric
 * @param visualization Visualization object
 */
export function getMetricLabelByIndex(index: number, visualization: VisualizationType): string {
  return visualization.aggregationType.metrics[index].customLabel === '' ?
    translateMetricAggregation(visualization.aggregationType.metrics[index].aggregation) : visualization.aggregationType.metrics[index].customLabel;
  // return (visualization.aggregationType.metrics[index].aggregation +
  //   ' ' + (visualization.aggregationType.metrics[index].aggregation === 'COUNT' ?
  //     '(' + visualization.aggregationType.metrics[index].id + ')' :
  //     '(' + visualization.aggregationType.metrics[index].field + ')'));
}
