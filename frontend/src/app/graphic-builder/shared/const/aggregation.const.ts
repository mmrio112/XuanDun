import {BucketAggregationEnum} from '../enums/bucket-aggregation.enum';
import {MetricAggregationEnum} from '../enums/metric-aggregation.enum';

export const AGGREGATIONS = [
  {
    label: 'graphicBuilder.chartBuilder.aggregations.average',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.AVERAGE
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.count',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.COUNT
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.max',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.MAX
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.median',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.MEDIAN
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.min',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.MIN
  },
  // {label: 'graphicBuilder.chartBuilder.aggregations.percentileRank', group: 'graphicBuilder.chartBuilder.aggregationGroups.metric', value: MetricAggregationEnum.PERCENTILE_RANK},
  // {label: 'graphicBuilder.chartBuilder.aggregations.percentiles', group: 'graphicBuilder.chartBuilder.aggregationGroups.metric', value: MetricAggregationEnum.PERCENTIL},
  {
    label: 'graphicBuilder.chartBuilder.aggregations.sum',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.SUM
  },
  // {label: 'graphicBuilder.chartBuilder.aggregations.topHit', group: 'graphicBuilder.chartBuilder.aggregationGroups.metric', value: MetricAggregationEnum.TOP_HIT},
  {
    label: 'graphicBuilder.chartBuilder.aggregations.uniqueCount',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.UNIQUE_COUNT
  },
  // {label: 'graphicBuilder.chartBuilder.aggregations.averageBucket', group: 'graphicBuilder.chartBuilder.aggregationGroups.metric', value: MetricAggregationEnum.AVG'},
  // {label: 'graphicBuilder.chartBuilder.aggregations.maxBucket', group: 'graphicBuilder.chartBuilder.aggregationGroups.metric', value: 'AVG'},
  // {label: 'graphicBuilder.chartBuilder.aggregations.minBucket', group: 'graphicBuilder.chartBuilder.aggregationGroups.metric', value: 'AVG'},
  // {label: 'graphicBuilder.chartBuilder.aggregations.sumBucket', group: 'graphicBuilder.chartBuilder.aggregationGroups.metric', value: 'AVG'},
];

export const PIE_AGGREGATIONS = [
  {
    label: 'graphicBuilder.chartBuilder.aggregations.count',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.COUNT
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.sum',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.SUM
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.topHit',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.TOP_HIT
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.uniqueCount',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.metric',
    value: MetricAggregationEnum.UNIQUE_COUNT
  }
];

export const BUCKETS_AGGREGATIONS = [
  // {label: 'graphicBuilder.chartBuilder.aggregations.dateRange', value: BucketAggregationEnum.DATE_RANGE},
  // {label: 'graphicBuilder.chartBuilder.aggregations.filters', value: BucketAggregationEnum.FILTERS},
  // {label: 'graphicBuilder.chartBuilder.aggregations.histogram', value: BucketAggregationEnum.HISTOGRAM},
  // {label: 'graphicBuilder.chartBuilder.aggregations.ipv4Range', value: BucketAggregationEnum.IPV4_RANGE},
  // {label: 'graphicBuilder.chartBuilder.aggregations.range', value: BucketAggregationEnum.RANGE},
  // {label: 'graphicBuilder.chartBuilder.aggregations.significantTerms', value: BucketAggregationEnum.SIGNIFICANT_TERMS},
  {
    label: 'graphicBuilder.chartBuilder.aggregations.terms',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.bucket',
    value: BucketAggregationEnum.TERMS
  },
  {
    label: 'graphicBuilder.chartBuilder.aggregations.dateHistogram',
    group: 'graphicBuilder.chartBuilder.aggregationGroups.bucket',
    value: BucketAggregationEnum.DATE_HISTOGRAM
  },
];
