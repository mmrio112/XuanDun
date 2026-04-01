export interface DashboardRefreshOption {
  labelKey: string;
  milliseconds: number;
}

export const TIME_DASHBOARD_REFRESH: DashboardRefreshOption[] = [
  {labelKey: 'common.refreshIntervals.tenSeconds', milliseconds: 10000},
  {labelKey: 'common.refreshIntervals.fiveMinutes', milliseconds: 300000},
  {labelKey: 'common.refreshIntervals.fifteenMinutes', milliseconds: 900000},
  {labelKey: 'common.refreshIntervals.thirtyMinutes', milliseconds: 1800000},
  {labelKey: 'common.refreshIntervals.oneHour', milliseconds: 3600000}
];

export const PAUSED_DASHBOARD_REFRESH: DashboardRefreshOption = {
  labelKey: 'common.refreshIntervals.paused',
  milliseconds: 0
};


