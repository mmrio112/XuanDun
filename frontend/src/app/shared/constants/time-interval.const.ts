export const TIME_INTERVAL: BucketDateHistogramInterval[] = [
  // {interval: '1ms', label: 'Millisecond'},
  // {interval: '1s', label: 'Second'},
  {interval: 'Minute', label: 'graphicBuilder.chartBuilder.dateHistogram.intervals.minute'},
  {interval: 'Hour', label: 'graphicBuilder.chartBuilder.dateHistogram.intervals.hour'},
  {interval: 'Day', label: 'graphicBuilder.chartBuilder.dateHistogram.intervals.day'},
  {interval: 'Week', label: 'graphicBuilder.chartBuilder.dateHistogram.intervals.week'},
  {interval: 'Month', label: 'graphicBuilder.chartBuilder.dateHistogram.intervals.month'},
  {interval: 'Quarter', label: 'graphicBuilder.chartBuilder.dateHistogram.intervals.quarter'},
  {interval: 'Year', label: 'graphicBuilder.chartBuilder.dateHistogram.intervals.year'}
];


// Second("second", "1s"),
//
//   Minute("minute", "1m"),
//
//   Hour("hour", "1h"),
//
//   Day("day", "1d"),
//
//   Week("week", "1w"),
//
//   Month("month", "1M"),
//
//   Quarter("quarter", "1q"),
//
//   Year("year", "1Y"),

export class BucketDateHistogramInterval {
  interval: string;
  label: string;
}
