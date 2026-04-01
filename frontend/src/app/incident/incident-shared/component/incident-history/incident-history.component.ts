import {Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {ITEMS_PER_PAGE} from '../../../../shared/constants/pagination.constants';
import {ElasticTimeEnum} from '../../../../shared/enums/elastic-time.enum';
import {IncidentHistoryActionEnum} from '../../../../shared/enums/incident/incident-history-action.enum';
import {UtmDateFormatEnum} from '../../../../shared/enums/utm-date-format.enum';
import {ElasticFilterCommonType} from '../../../../shared/types/filter/elastic-filter-common.type';
import {IncidentHistoryType} from '../../../../shared/types/incident/incident-history.type';
import {UtmIncidentType} from '../../../../shared/types/incident/utm-incident.type';
import {TimeFilterType} from '../../../../shared/types/time-filter.type';
import {resolveInstantDate} from '../../../../shared/util/utm-time.util';
import {UtmIncidentHistoryService} from '../../services/utm-incident-history.service';

@Component({
  selector: 'app-incident-history',
  templateUrl: './incident-history.component.html',
  styleUrls: ['./incident-history.component.scss']
})
export class IncidentHistoryComponent implements OnInit {
  @Input() incident: UtmIncidentType;
  sevenDaysRange: ElasticFilterCommonType = {last: 30, time: ElasticTimeEnum.DAY, label: 'timeFilter.common.last30Days'};
  items: IncidentHistoryType[] = [];
  loadingMore = false;
  page = 1;
  filterTime: TimeFilterType = resolveInstantDate(ElasticTimeEnum.DAY, 30);
  loading = true;
  formatDateEnum = UtmDateFormatEnum;
  action: IncidentHistoryActionEnum;
  noMoreResult = false;
  totalItems: any;
  itemsPerPage = 15;
  actions: IncidentHistoryActionEnum[] = [];

  constructor(private incidentHistoryService: UtmIncidentHistoryService,
              private translateService: TranslateService) {
  }

  ngOnInit(): void {
    this.page = 1;
    this.items = [];
    this.getIncidentHistory();

  }

  getIncidentHistory() {
    const req = {
      'incidentId.equals': this.incident.id,
      'actionType.equals': this.action,
      'actionDate.greaterThanOrEqual': this.filterTime.timeFrom,
      'actionDate.lessThanOrEqual': this.filterTime.timeTo,
      page: this.page - 1,
      size: this.itemsPerPage,
      sort: 'actionDate,desc'
    };
    this.incidentHistoryService.query(req).subscribe(response => {
      this.loadingMore = false;
      this.loading = false;
      this.items = response.body;
      this.totalItems = Number(response.headers.get('X-Total-Count'));
      this.actions = Array.from(new Set(response.body.concat(this.items).map( item => item.actionType)));
    });
  }

  onScroll() {
    this.loadingMore = true;
    this.page += 1;
    this.getIncidentHistory();
  }

  resolveClassByAction(action: IncidentHistoryActionEnum): string {
    switch (action) {
      case IncidentHistoryActionEnum.INCIDENT_CREATED:
        return 'utm_tmlabel_incident';
      case IncidentHistoryActionEnum.INCIDENT_NOTE_ADD:
        return 'utm_tmlabel_note';
      case IncidentHistoryActionEnum.INCIDENT_STATUS_CHANGE:
        return 'utm_tmlabel_status';
      case IncidentHistoryActionEnum.INCIDENT_ALERT_ADD:
        return 'utm_tmlabel_alert';
      case IncidentHistoryActionEnum.INCIDENT_ALERT_STATUS_CHANGED:
        return 'utm_tmlabel_status';
      case IncidentHistoryActionEnum.INCIDENT_COMMAND_EXECUTED:
        return 'utm_tmlabel_command';
      default:
        return 'utm_tmlabel_not_found';
    }
  }

  onFilterTimeChange($event: TimeFilterType) {
    this.filterTime = $event;
    this.page = 1;
    this.items = [];
    this.getIncidentHistory();
  }

  filterByAction($event) {
    this.items = [];
    this.page = 1;
    this.action = $event;
    this.getIncidentHistory();
  }

  resolveActionLabel(action: IncidentHistoryActionEnum): string {
    switch (action) {
      case IncidentHistoryActionEnum.INCIDENT_CREATED:
        return 'incidentManagement.history.actions.created';
      case IncidentHistoryActionEnum.INCIDENT_MERGED:
        return 'incidentManagement.history.actions.merged';
      case IncidentHistoryActionEnum.INCIDENT_COMPLETED:
        return 'incidentManagement.history.actions.completed';
      case IncidentHistoryActionEnum.INCIDENT_ALERT_ADD:
        return 'incidentManagement.history.actions.alertAdded';
      case IncidentHistoryActionEnum.INCIDENT_ALERT_DELETED:
        return 'incidentManagement.history.actions.alertDeleted';
      case IncidentHistoryActionEnum.INCIDENT_ALERT_STATUS_CHANGED:
        return 'incidentManagement.history.actions.alertStatusChanged';
      case IncidentHistoryActionEnum.INCIDENT_ALERT_MOVED:
        return 'incidentManagement.history.actions.alertMoved';
      case IncidentHistoryActionEnum.INCIDENT_ASSIGNED_TO:
        return 'incidentManagement.history.actions.assignedTo';
      case IncidentHistoryActionEnum.INCIDENT_ASSIGNED_CHANGE:
        return 'incidentManagement.history.actions.assignedChange';
      case IncidentHistoryActionEnum.INCIDENT_STATUS_CHANGE:
        return 'incidentManagement.history.actions.statusChange';
      case IncidentHistoryActionEnum.INCIDENT_NOTE_ADD:
        return 'incidentManagement.history.actions.noteAdded';
      case IncidentHistoryActionEnum.INCIDENT_NOTE_CHANGE:
        return 'incidentManagement.history.actions.noteChanged';
      case IncidentHistoryActionEnum.INCIDENT_COMMAND_EXECUTED:
        return 'incidentManagement.history.actions.commandExecuted';
      default:
        return 'incidentManagement.history.actions.statusChange';
    }
  }

  resolveActionDetail(item: IncidentHistoryType): string {
    const detail = item && item.actionDetail ? item.actionDetail : '';
    switch (item ? item.actionType : null) {
      case IncidentHistoryActionEnum.INCIDENT_CREATED:
        return this.translateService.instant('incidentManagement.history.details.incidentCreated', {
          count: this.extractFirstNumber(detail)
        });
      case IncidentHistoryActionEnum.INCIDENT_MERGED:
        return this.translateService.instant('incidentManagement.history.actions.merged');
      case IncidentHistoryActionEnum.INCIDENT_COMPLETED:
        return this.translateService.instant('incidentManagement.history.actions.completed');
      case IncidentHistoryActionEnum.INCIDENT_ALERT_ADD:
        return this.translateService.instant('incidentManagement.history.details.alertsAdded', {
          count: this.extractFirstNumber(detail)
        });
      case IncidentHistoryActionEnum.INCIDENT_ALERT_DELETED:
        return this.translateService.instant('incidentManagement.history.actions.alertDeleted');
      case IncidentHistoryActionEnum.INCIDENT_ALERT_STATUS_CHANGED:
        return this.translateService.instant('incidentManagement.history.details.alertsStatusChanged', {
          status: this.resolveIncidentStatusText(detail.replace(/^Alerts changed to\s*/i, ''))
        });
      case IncidentHistoryActionEnum.INCIDENT_ALERT_MOVED:
        return this.translateService.instant('incidentManagement.history.actions.alertMoved');
      case IncidentHistoryActionEnum.INCIDENT_ASSIGNED_TO:
        return this.translateService.instant('incidentManagement.history.actions.assignedTo');
      case IncidentHistoryActionEnum.INCIDENT_ASSIGNED_CHANGE:
        return this.translateService.instant('incidentManagement.history.actions.assignedChange');
      case IncidentHistoryActionEnum.INCIDENT_STATUS_CHANGE:
        return this.resolveStatusChangedDetail(detail);
      case IncidentHistoryActionEnum.INCIDENT_NOTE_ADD:
        return this.translateService.instant('incidentManagement.history.details.noteAdded');
      case IncidentHistoryActionEnum.INCIDENT_NOTE_CHANGE:
        return this.translateService.instant('incidentManagement.history.details.noteChanged');
      case IncidentHistoryActionEnum.INCIDENT_COMMAND_EXECUTED:
        return this.resolveCommandExecutedDetail(detail);
      default:
        return detail;
    }
  }

  private resolveStatusChangedDetail(detail: string): string {
    const solutionPrefix = ' with solution: ';
    const solutionIndex = detail.indexOf(solutionPrefix);
    const baseDetail = solutionIndex !== -1 ? detail.slice(0, solutionIndex) : detail;
    const solution = solutionIndex !== -1 ? detail.slice(solutionIndex + solutionPrefix.length) : '';
    const match = baseDetail.match(/^Incident status changed from\s+(.+?)\s+to\s+(.+)$/i);
    if (!match) {
      return detail;
    }

    const from = this.resolveIncidentStatusText(match[1]);
    const to = this.resolveIncidentStatusText(match[2]);
    if (solution) {
      return this.translateService.instant('incidentManagement.history.details.statusChangedWithSolution', {
        from,
        to,
        solution
      });
    }

    return this.translateService.instant('incidentManagement.history.details.statusChanged', {
      from,
      to
    });
  }

  private resolveCommandExecutedDetail(detail: string): string {
    const agentMatch = detail.match(/^Command executed over agent\s+(.+?)(?:,\s*command\s+(.+))?$/i);
    if (!agentMatch) {
      return detail;
    }

    const agent = agentMatch[1];
    const command = agentMatch[2];
    if (command) {
      return this.translateService.instant('incidentManagement.history.details.commandExecutedWithCommand', {
        agent,
        command
      });
    }

    return this.translateService.instant('incidentManagement.history.details.commandExecuted', {
      agent
    });
  }

  private resolveIncidentStatusText(rawStatus: string): string {
    switch ((rawStatus || '').trim().toLowerCase()) {
      case 'open':
        return this.translateService.instant('incidentStatus.open');
      case 'in review':
      case 'in_review':
      case 'inreview':
        return this.translateService.instant('incidentStatus.inReview');
      case 'completed':
        return this.translateService.instant('incidentStatus.completed');
      case 'merged':
        return this.translateService.instant('incidentStatus.merged');
      default:
        return rawStatus;
    }
  }

  private extractFirstNumber(text: string): number | string {
    const match = text.match(/\d+/);
    return match ? Number(match[0]) : '';
  }

  loadPage($event: number) {
    this.page = $event;
    this.getIncidentHistory();
  }

  onItemsPerPageChange($event: number) {
    this.itemsPerPage = $event;
    this.getIncidentHistory();

  }
}
