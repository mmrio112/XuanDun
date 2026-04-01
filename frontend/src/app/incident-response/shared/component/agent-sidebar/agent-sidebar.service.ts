import {HttpResponse} from '@angular/common/http';
import {Injectable, SimpleChanges} from '@angular/core';
import {BehaviorSubject, of} from 'rxjs';
import {catchError, filter, finalize, map, switchMap, tap} from 'rxjs/operators';
import {NetScanType} from '../../../../assets-discover/shared/types/net-scan.type';
import {UtmToastService} from '../../../../shared/alert/utm-toast.service';
import {UtmAgentManagerService} from '../../../../shared/services/agent/utm-agent-manager.service';
import {AgentType} from '../../../../shared/types/agent/agent.type';
import {
  ModalConfirmationComponent
} from "../../../../shared/components/utm/util/modal-confirmation/modal-confirmation.component";
import {ModalService} from "../../../../core/modal/modal.service";

@Injectable({
  providedIn: 'root'
})
export class AgentSidebarService {

  private request = new BehaviorSubject<any>(null);
  private loading = new BehaviorSubject<boolean>(false);
  private selectedAgent = new BehaviorSubject<AgentType>(null);

  request$ = this.request.asObservable();
  loading$ = this.loading.asObservable();
  selectedAgent$ = this.selectedAgent.asObservable();

  agents$ = this.request$
    .pipe(
      filter(request => !!request),
      tap(() => this.loading.next(true)),
      switchMap((request) => this.utmAgentManagerService.getAgents(request)
        .pipe(
          map((response: HttpResponse<AgentType[]>) => response.body),
          catchError(() => {
            this.toastService.showError('common.error', 'incidentResponse.interactiveConsole.sidebar.fetchAgentsError');
            return of([] as AgentType[]);
          }),
          finalize(() => this.loading.next(false))
        )
      ),
    );

  constructor(private utmAgentManagerService: UtmAgentManagerService,
              private toastService: UtmToastService,
              private modalService: ModalService) {}

  loadData(request: any) {
    this.request.next(request);
  }

  selectAgent(agent: AgentType) {
    if (!!agent && !!this.selectedAgent.value && this.selectedAgent.value.hostname !== agent.hostname) {
      this.changeAgent(agent);
    } else {
      this.selectedAgent.next(agent);
    }
  }

  reset() {
    this.request.next(null);
  }

  changeAgent(agent: AgentType): void {
    const modal = this.modalService.open(ModalConfirmationComponent, { centered: true });

    modal.componentInstance.header = 'incidentResponse.interactiveConsole.sidebar.activeSessionTitle';
    modal.componentInstance.message = 'incidentResponse.interactiveConsole.sidebar.activeSessionMessage';
    modal.componentInstance.messageParams = {hostname: this.selectedAgent.value.hostname};
    modal.componentInstance.confirmBtnText = 'incidentResponse.interactiveConsole.sidebar.switchAgent';
    modal.componentInstance.confirmBtnIcon = 'icon-terminal';
    modal.componentInstance.confirmBtnType = 'default';

    modal.result.then(() => {
      this.selectedAgent.next(agent);
    }).catch(() => {
    });
  }

}
