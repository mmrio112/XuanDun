import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {TranslateService} from '@ngx-translate/core';
import {ChartModel} from '../../../../shared/chart/types/chart.model';
import {VsSeverityResolverService} from '../../../../shared/services/scan/vs-severity-resolver.service';
import {OpenvasOptionModel} from '../../../shared/model/assets/openvas-chart/openvas-option.model';
import {UTM_FONT_FAMILY} from 'src/app/shared/constants/font.constant';
import {VsSeverityEnum} from '../../../../vulnerability-scanner/shared/enums/vs-severity.enum';

@Injectable({
  providedIn: 'root'
})
export class PieSeverityClassDef {
  private readonly severityOrder = [
    VsSeverityEnum.HIGH,
    VsSeverityEnum.MEDIUM,
    VsSeverityEnum.LOW,
    VsSeverityEnum.LOG,
    VsSeverityEnum.UNKNOWN
  ];

  constructor(private severityResolver: VsSeverityResolverService,
              private translateService: TranslateService) {
  }

  public buildChartBySeverityClass(chart: OpenvasOptionModel) {
    let pie: any = {};
    this.processBySeverityClass(chart).subscribe(pieOption => {
      pie = {
        grid: {
          top: '35px',
          right: 0,
          bottom: 0,
          left: 0,
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} ({d}%)',
          backgroundColor: 'rgba(0,75,139,0.85)',
          padding: 10,
          textStyle: {
            fontSize: 13,
            fontFamily: UTM_FONT_FAMILY
          }
        },
        legend: {
          orient: 'vertical',
          top: 'center',
          left: 0,
          itemHeight: 8,
          itemWidth: 8,
          data: pieOption.legend,
        },
        series: [
          {
            name: this.translateService.instant('common.severity'),
            type: 'pie',
            radius: ['50%', '80%'],
            center: ['57.5%', '50.5%'],
            itemStyle: {
              normal: {
                borderWidth: 1,
                borderColor: '#fff',
                label: {
                  show: false
                },
                labelLine: {
                  show: true
                }
              },
              emphasis: {
                label: {
                  show: true,
                  position: 'center',
                  textStyle: {
                    fontSize: '15',
                    fontWeight: '500'
                  }
                }
              }
            },
            data: pieOption.values
          }
        ]
      };
    });
    return pie;
  }

  public buildChartResultsByCVSS(chart: OpenvasOptionModel) {
    let bar: any = {};
    this.processResultsByCVSS(chart).subscribe(barOption => {
      bar = {
        tooltip: {
          trigger: 'axis',
          backgroundColor: 'rgba(0,75,139,0.85)',
          padding: 10,
          textStyle: {
            fontSize: 13,
            fontFamily: UTM_FONT_FAMILY
          }
        },
        grid: {
          left: '0',
          top: '35px',
          right: '0',
          bottom: '35px'
        },
        calculable: true,
        yAxis: [{
          type: 'value',
          boundaryGap: [0, 0.01],
          axisLabel: {
            color: '#333'
          },
          axisLine: {
            lineStyle: {
              color: '#999'
            }
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#eee',
              type: 'dashed'
            }
          }
        }],
        xAxis: [
          {
            type: 'category',
            data: barOption.legend
          }
        ],
        series: [
          {
            name: 'CVSS',
            type: 'bar',
            data: barOption.values
          },
        ]
      };
    });
    return bar;
  }

  public buildChartOperatingSystemsBySeverityClass(chart: OpenvasOptionModel) {
    let pie: any = {};
    this.processOperatingSystemsBySeverityClass(chart).subscribe(pieOption => {
      pie = {
        grid: {
          top: '0px',
          right: 0,
          bottom: 0,
          left: '35px',
          position: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} ({d}%)',
          backgroundColor: 'rgba(0,75,139,0.85)',
          padding: 10,
          textStyle: {
            fontSize: 13,
            fontFamily: UTM_FONT_FAMILY
          }
        },
        legend: {
          orient: 'vertical',
          top: 'center',
          left: 0,
          itemHeight: 8,
          itemWidth: 8,
          data: pieOption.legend,
        },
        series: [
          {
            name: this.translateService.instant('common.severity'),
            type: 'pie',
            radius: ['50%', '80%'],
            center: ['57.5%', '50.5%'],
            itemStyle: {
              normal: {
                borderWidth: 1,
                borderColor: '#fff',
                label: {
                  show: false
                },
                labelLine: {
                  show: true
                }
              },
              emphasis: {
                label: {
                  show: true,
                  position: 'center',
                  textStyle: {
                    fontSize: '15',
                    fontWeight: '500'
                  }
                }
              }
            },
            data: pieOption.values
          }
        ]
      };
    });
    return pie;
  }

  private processBySeverityClass(chart: OpenvasOptionModel): Observable<ChartModel> {
    return new Observable<ChartModel>((data) => {
      const config: ChartModel = {series: [], values: [], legend: []};
      if (chart.groups !== null) {
        const severityMap = new Map<string, number>();
        for (const group of chart.groups) {
          const severityName = this.severityResolver.resolveSeverityLabel(group.value);
          severityMap.set(severityName, (severityMap.get(severityName) || 0) + Number.parseFloat(group.count));
        }
        for (const severity of this.severityOrder) {
          const count = severityMap.get(severity);
          if (count !== undefined) {
            const label = this.translateService.instant(this.severityResolver.resolveSeverityLabelKey(severity));
            config.legend.push(label);
            config.values.push({
              name: label,
              itemStyle: {
                color: this.severityResolver.resolveColorByName(severity),
              },
              value: count
            });
          }
        }
        data.next(config);
      } else {
        data.next(null);
      }
    });
  }

  private processResultsByCVSS(chart: OpenvasOptionModel): Observable<ChartModel> {
    return new Observable<ChartModel>((data) => {
      const config: ChartModel = {series: [], values: [], legend: []};
      if (chart.groups !== null) {
        for (const group of chart.groups) {
          const value = this.severityResolver.resolveSeverityFixed(group.value);
          config.legend.push(value);
          config.values.push({
            name: value,
            itemStyle: {
              color: this.severityResolver.resolveColor(value),
            },
            value: Number.parseFloat(group.count)
          });
        }
        config.legend = Array.from(new Set(config.legend)).sort();
        config.values = Array.from(new Set(config.values)).sort((a, b) => {
          return a.name > b.name ? 1 : -1;
        });
        data.next(config);
      } else {
        data.next(null);
      }
    });
  }

  private processOperatingSystemsBySeverityClass(chart: OpenvasOptionModel): Observable<ChartModel> {
    return new Observable<ChartModel>((data) => {
      const config: ChartModel = {series: [], values: [], legend: []};
      const severityMap = new Map<string, number>();
      for (const group of chart.groups) {
        const severityName = this.severityResolver.resolveSeverityLabel(group.value);
        severityMap.set(severityName, (severityMap.get(severityName) || 0) + Number.parseFloat(group.count));
      }
      for (const severity of this.severityOrder) {
        const count = severityMap.get(severity);
        if (count !== undefined) {
          const label = this.translateService.instant(this.severityResolver.resolveSeverityLabelKey(severity));
          config.legend.push(label);
          config.values.push({
            name: label,
            itemStyle: {
              color: this.severityResolver.resolveColorByName(severity),
            },
            value: count
          });
        }
      }
      data.next(config);
    });
  }

}
