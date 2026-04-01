import {ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {ModalService} from '../../../../core/modal/modal.service';
import {
  ModalConfirmationComponent
} from '../../../../shared/components/utm/util/modal-confirmation/modal-confirmation.component';
import {replaceCommandTokens} from '../../../../shared/util/replace-command-tokens.util';
import {UtmModulesEnum} from '../../../shared/enum/utm-module.enum';

@Component({
  selector: 'app-agent-action-command',
  template: `
    <div class="flex-container mt-2 mb-3">
      <ng-select [items]="platforms"
                 (change)="platformEmitter.emit($event)"
                 bindLabel="name"
                 [placeholder]="'common.selectPlatform' | translate"
                 [(ngModel)]="selectedPlatform"
                 class="flex-item">
        <ng-template ng-label-tmp let-item="item">
          {{ item.name | translate }}
        </ng-template>
        <ng-template ng-option-tmp let-item="item">
          {{ item.name | translate }}
        </ng-template>
      </ng-select>
      <ng-select *ngIf="!hideProtocols"
                [items]="protocols"
                 bindLabel="name"
                 [placeholder]="'common.selectProtocol' | translate"
                 [(ngModel)]="selectedProtocol"
                 class="flex-item">
        <ng-template ng-label-tmp let-item="item">
          {{ item.name | translate }}
        </ng-template>
        <ng-template ng-option-tmp let-item="item">
          {{ item.name | translate }}
        </ng-template>
      </ng-select>
      <ng-select *ngIf="!hideActions"
                 [items]="actions"
                 (change)="onChangeAction($event)"
                 bindLabel="name"
                 [placeholder]="'common.selectAction' | translate"
                 [(ngModel)]="selectedAction"
                 class="flex-item">
        <ng-template ng-label-tmp let-item="item">
          {{ item.name | translate }}
        </ng-template>
        <ng-template ng-option-tmp let-item="item">
          {{ item.name | translate }}
        </ng-template>
      </ng-select>
    </div>
    <div *ngIf="this.selectedProtocol && this.selectedProtocol.tls && selectedAction"
         class="alert alert-info alert-styled-right mt-2">
      {{ 'appModule.guides.shared.tlsCertificatesNotice' | translate }}
    </div>
    <ng-container *ngIf="selectedProtocol && selectedPlatform && selectedAction">
      <span class="font-weight-semibold mb-2">{{selectedPlatform.shell | translate}}</span>
      <app-utm-code-view *ngFor="let command of commands" class="" [code]=command></app-utm-code-view>
    </ng-container>
  `,
  styles: [`
    .flex-container {
      display: flex;
    }

    .flex-item {
      flex-grow: 1;
      margin-right: 10px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class AgentActionCommandComponent implements OnInit{
  @Output() platformEmitter = new EventEmitter();
  @Input() platforms: any[];
  @Input() agent: string;
  @Input() hideActions = false;
  @Input() hideProtocols = false;
  @Input() protocols = [
    {id: 1, name: 'common.tcp', protocol: 'tcp', tls: false},
    {id: 2, name: 'common.tcpTls', protocol: 'tcp', tls: true},
    {id: 3, name: 'common.udp', protocol: 'udp', tls: false}
  ];

  actions = [
    {id: 1, name: 'common.enable', action: 'enable-integration'},
    {id: 2, name: 'common.disable', action: 'disable-integration'}
  ];

  _selectedProtocol: any;
  _selectedPlatform: any;
  _selectedAction: any;
  module = UtmModulesEnum;

  constructor(private modalService: ModalService) {
  }

  ngOnInit(): void {}

  get commands() {

    const protocol = this.selectedProtocol ? this.selectedProtocol.protocol : '';

    const command = replaceCommandTokens(this.selectedPlatform.command, {
        ACTION: this.selectedAction && this.selectedAction.action || '',
        AGENT_NAME: this.agent || '',
        PROTOCOL: protocol,
        TLS: this.selectedProtocol && this.selectedProtocol.tls &&
          this.selectedAction.action === 'enable-integration' ? `--tls` : ''
      });

    if (this.selectedProtocol && this.selectedProtocol.tls &&
      this.selectedAction.action === 'enable-integration') {
      const extras = this.selectedPlatform.extraCommands ? this.selectedPlatform.extraCommands : [];
      return [...extras, command];
    }

    return [command];
  }

  get selectedPlatform() {
    return this._selectedPlatform;
  }

  @Input()
  set selectedPlatform(platform) {
    this._selectedPlatform = platform;
  }

  get selectedProtocol() {
    return this._selectedProtocol;
  }

  set selectedProtocol(protocol) {
    this._selectedProtocol = protocol;
  }

  get selectedAction() {
    return this._selectedAction;
  }

  set selectedAction(action) {
    this._selectedAction = action;
  }
  onChangeAction(action: any) {
    if (this.selectedPlatform && this.selectedProtocol && action.action === 'disable-integration') {
      this.openModal();
    }
  }

  openModal() {
    const modalSource = this.modalService.open(ModalConfirmationComponent, {centered: true});

    modalSource.componentInstance.header = 'appModule.guides.shared.disableIntegrationCommandTitle';
    modalSource.componentInstance.message = 'appModule.guides.shared.disableIntegrationCommandMessage';
    modalSource.componentInstance.confirmBtnText = 'common.accept';
    modalSource.componentInstance.confirmBtnIcon = 'icon-cog3';
    modalSource.componentInstance.confirmBtnType = 'default';
    modalSource.componentInstance.hideBtnCancel = true;
    modalSource.result.then(() => {

    });
  }
}
