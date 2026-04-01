import {ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {ModalService} from '../../../../core/modal/modal.service';
import {UtmDashboardVisualizationType} from '../../../../shared/chart/types/dashboard/utm-dashboard-visualization.type';
import {VisualizationType} from '../../../../shared/chart/types/visualization.type';
import {ModalAddNoteComponent} from '../../../../shared/components/utm/util/modal-add-note/modal-add-note.component';
import {ChartTypeEnum} from '../../../../shared/enums/chart-type.enum';
import {TimeWindowsService} from '../../../shared/components/utm-cp-section/time-windows.service';
import {ComplianceStatusEnum} from '../../../shared/enums/compliance-status.enum';
import {ComplianceReportType} from '../../../shared/type/compliance-report.type';


export type ComplianceStatus = 'complaint' | 'non_complaint';

@Component({
  selector: 'app-compliance-status',
  templateUrl: './compliance-status.component.html',
  styleUrls: ['./compliance-status.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ComplianceStatusComponent implements OnInit {
  @Input() template: 'default' | 'dropdown' = 'default';
  private _report: ComplianceReportType;
  vis: VisualizationType;

  @Output() visualization = new EventEmitter<any>();
  changing: any;
  status: ComplianceStatus = 'complaint';
  loading = false;
  ComplianceStatus = ComplianceStatusEnum;

  constructor(private timeWindowsService: TimeWindowsService,
              private modalService: ModalService) {
  }

  ngOnInit() {}

  @Input() set report(value: ComplianceReportType) {
    if (value) {
      this._report = value;
      const visualizationType: UtmDashboardVisualizationType = value.dashboard.find(vis =>
        vis.visualization.chartType === ChartTypeEnum.TABLE_CHART || vis.visualization.chartType === ChartTypeEnum.LIST_CHART);

      if (visualizationType) {
        this.visualization.emit(visualizationType);
        this.vis = visualizationType.visualization;
      }
      const time = visualizationType.visualization.filterType.find(filterType => filterType.field === '@timestamp');
      if (time) {
        this.timeWindowsService.changeTimeWindows({
          reportId: value.id,
          time: time.value[0]
        });
      }
    }
  }

  get report() {
    return this._report;
  }

  onClick(event: Event) {
    event.stopPropagation();
  }

  changeStatusTo(status: ComplianceStatusEnum) {
    const modalRef = this.modalService.open(ModalAddNoteComponent, {centered: true});
    modalRef.componentInstance.report = this.report;
    modalRef.componentInstance.isComplaint = this.isComplaint();
    modalRef.componentInstance.header = 'complianceStatus.confirmTitle';
    modalRef.componentInstance.message = this.getModalMessage(status);
    modalRef.componentInstance.confirmBtnText = 'common.confirm';
    modalRef.componentInstance.confirmBtnIcon = 'icon-checkmark-circle';
    modalRef.componentInstance.confirmBtnType = 'confirm';
    modalRef.componentInstance.cancelBtnText = 'common.cancel';
    modalRef.result.then(() => {
      // this.reportService.loadReportNote(this.report);
    });
  }

  getModalMessage(_status: ComplianceStatusEnum) {
    return !this.isComplaint()
      ? 'complianceStatus.compliantMessage'
      : this.isComplaint()
        ? 'complianceStatus.nonCompliantMessage'
        : '';
  }

  isComplaint() {
    return this.report.configReportStatus === ComplianceStatusEnum.COMPLIANT
      || (this.report.configReportNote && this.report.configReportNote !== '');
  }
}
