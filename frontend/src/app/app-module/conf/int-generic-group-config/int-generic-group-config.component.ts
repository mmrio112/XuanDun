import {ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {Subject} from 'rxjs';
import {debounceTime, finalize, map, takeUntil, tap} from 'rxjs/operators';
import {ModalService} from '../../../core/modal/modal.service';
import {UtmToastService} from '../../../shared/alert/utm-toast.service';
import {
  ModalConfirmationComponent
} from '../../../shared/components/utm/util/modal-confirmation/modal-confirmation.component';
import {ModuleChangeStatusBehavior} from '../../shared/behavior/module-change-status.behavior';
import {IntCreateGroupComponent} from '../../shared/components/int-create-group/int-create-group.component';
import {GroupTypeEnum} from '../../shared/enum/group-type.enum';
import {UtmModuleCollectorService} from '../../shared/services/utm-module-collector.service';
import {UtmModuleGroupConfService} from '../../shared/services/utm-module-group-conf.service';
import {UtmModuleGroupService} from '../../shared/services/utm-module-group.service';
import {UtmModuleGroupConfType} from '../../shared/type/utm-module-group-conf.type';
import {UtmModuleGroupType} from '../../shared/type/utm-module-group.type';
import {CollectorConfiguration} from './int-config-types/collector-configuration';
import {IntegrationConfig} from './int-config-types/integration-config';
import {IntegrationConfigFactory} from './int-config-types/IntegrationConfigFactory';

@Component({
  selector: 'app-int-generic-group-config',
  templateUrl: './int-generic-group-config.component.html',
  styleUrls: ['./int-generic-group-config.component.css']
})
export class IntGenericGroupConfigComponent implements OnInit, OnChanges, OnDestroy {
  @Input() serverId: number;
  @Input() moduleId: number;
  @Input() groupType = GroupTypeEnum.TENANT;
  @Input() allowAdd = true;
  @Input() editable = true;
  @Input() disablePreAction = false;
  @Output() configValidChange = new EventEmitter<boolean>();
  @Output() runDisablePreAction = new EventEmitter<boolean>();
  loading = true;
  pendingChanges = false;
  changes: { keys: UtmModuleGroupConfType[], moduleId: number };
  savingConfig = false;
  btnTittle: string;
  GroupTypeEnum = GroupTypeEnum;
  configs: UtmModuleGroupConfType[] = [];
  groupName: string;
  config: IntegrationConfig;
  inputChange$ = new Subject<{id: number, value: string}>();
  destroy$ = new Subject<void>();
  uniqueConfigNameConstrain = false;
  invalidDomainOrIp = false;
  savingConfigs = new Map<number, boolean>();

  constructor(private utmModuleGroupService: UtmModuleGroupService,
              private toast: UtmToastService,
              private utmModuleGroupConfService: UtmModuleGroupConfService,
              private modalService: ModalService,
              private moduleChangeStatusBehavior: ModuleChangeStatusBehavior,
              private collectorService: UtmModuleCollectorService,
              private translateService: TranslateService,
              public configFactory: IntegrationConfigFactory,
              private cdr: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.config = this.configFactory.getConfiguration(this.groupType);
    this.getGroups().subscribe();
    this.changes = {keys: [], moduleId: this.moduleId};
    this.btnTittle = this.groupType === GroupTypeEnum.TENANT ?
      'appModule.groupConfig.addTenant' : 'appModule.groupConfig.addCollector';
    this.groupName = this.groupType === GroupTypeEnum.TENANT ? 'tenant' : 'collector';

    this.inputChange$
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(400))
      .subscribe(event => {
        this.uniqueConfigNameConstrain = this.uniqueConfigNameConstrain = this.groups
          .filter(g => g.id !== event.id)
          .some(group =>
              group.moduleGroupConfigurations.some(config =>
               config.confOptions === 'unique' && config.confValue.toLowerCase() === event.value.toLowerCase()
              )
        );
      });

  }

  get groups() {
    return this.config.groups;
  }

  get collectors() {
    return (this.config as CollectorConfiguration).collectors;
  }

  get collectorList() {
    return (this.config as CollectorConfiguration).collectorList;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.disablePreAction && changes.disablePreAction.currentValue) {
      const collectors = [];
      this.collectorList.forEach( c => {
        collectors.push({
          moduleId: this.moduleId,
          keys: this.configs,
          collector: {
            ...c,
            group: null,
          }
        });
      });
      this.collectorService.bulkCreate(collectors)
          .pipe(map(response => response.body.results))
          .subscribe( results => {
            if (results.every( r => r.status === 'success')) {
              this.moduleChangeStatusBehavior.setStatus(false, false);
              this.getGroups().subscribe();
            } else {
              this.toast.showError('common.problem',
                  'appModule.groupConfig.removeCollectorErrorMessage');
            }
          },
          error => console.error('Error removing collector configuration', error));
    }
  }

  getGroups() {
    this.loading = true;
    return this.config.getIntegrationConfigs(this.moduleId)
        .pipe(
            tap(() => {
              this.configValidChange.emit(this.tenantGroupConfigValid());
              this.loading = false;
            }));
  }

  createGroup() {
    this.getGroups().subscribe(res => {
      const modal = this.modalService.open(IntCreateGroupComponent, {centered: true});
      modal.componentInstance.moduleId = this.moduleId;
      modal.componentInstance.groupType = this.groupType;
      modal.componentInstance.collectors = this.groupType === GroupTypeEnum.COLLECTOR ?
          this.collectorService.getCollectors(this.groups, this.collectorList) : [];

      modal.componentInstance.groupChange.subscribe(group => {
        this.getGroups().subscribe();
      });
    });
  }

  editGroup(group: UtmModuleGroupType) {
    const modal = this.modalService.open(IntCreateGroupComponent, {centered: true});
    modal.componentInstance.moduleId = this.moduleId;
    modal.componentInstance.group = group;
    modal.componentInstance.groupType = this.groupType;
    modal.componentInstance.collectors = this.groupType === GroupTypeEnum.COLLECTOR ? this.collectors : [];
    modal.componentInstance.groupChange.subscribe(groupResponse => {
      this.getGroups().subscribe();
    });
  }

  deleteGroup(group: UtmModuleGroupType) {
    const deleteModal = this.modalService.open(ModalConfirmationComponent, {centered: true});
    deleteModal.componentInstance.header = this.groupType === GroupTypeEnum.TENANT
      ? 'appModule.groupConfig.deleteTenantTitle'
      : 'appModule.groupConfig.deleteCollectorTitle';
    deleteModal.componentInstance.message = this.groupType === GroupTypeEnum.TENANT
      ? 'appModule.groupConfig.deleteTenantMessage'
      : 'appModule.groupConfig.deleteCollectorMessage';

    deleteModal.componentInstance.confirmBtnText = 'common.delete';
    deleteModal.componentInstance.confirmBtnIcon = 'icon-stack-cancel';
    deleteModal.componentInstance.confirmBtnType = 'delete';
    deleteModal.result.then(() => {
      this.deleteAction(group);
    });
  }

  deleteAction(param: any) {
    this.config.deleteIntegrationConfigs(param)
        .subscribe(response => {
          this.toast.showSuccessBottom('appModule.groupConfig.groupDeletedSuccessfully');
          if (this.groups.length === 1) {
            this.moduleChangeStatusBehavior.setStatus(false, false);
          }
          this.getGroups().subscribe();
        }, error => {
          this.toast.showError('common.problem',
            'appModule.groupConfig.deleteGroupErrorMessage');
        });
  }

  saveConfig(group: UtmModuleGroupType) {
    this.savingConfigs.set(group.id, true);
    const configs = this.changes.keys.filter(change => change.groupId === group.id);

    this.utmModuleGroupConfService.update({
      moduleId: group.moduleId,
      keys: configs
    }).pipe(
      finalize(() => {
        this.savingConfigs.set(group.id, false);
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: () => {
        this.pendingChanges = false;
        this.changes = { keys: [], moduleId: this.moduleId };
        this.configValidChange.emit(this.tenantGroupConfigValid());
        this.toast.showSuccessBottom('common.configurationSavedSuccessfully');
      },
      error: err => {
        if (err.status === 400) {
          this.toast.showError('common.problem',
            'appModule.groupConfig.invalidConfigurationMessage');
        } else {
          this.toast.showError('common.problem',
            'appModule.groupConfig.saveTenantErrorMessage');
        }
      }
    });
  }

  tenantIsConfigValid(group: UtmModuleGroupType): boolean {

    const required = group.moduleGroupConfigurations.filter(value => value.confRequired === true && this.isVisible(value));
    const valid = required.filter(value => value.confValue !== null && value.confValue);

    if (this.groupType === GroupTypeEnum.COLLECTOR) {
      return valid.length === required.length && !((this.config as CollectorConfiguration).validateUniqueHostNameByCollector(group));
    } else {
      return valid.length === required.length;
    }
  }

  tenantGroupConfigValid(): boolean {
    let required = [];
    let valid = [];
    this.groups.forEach((group) => {
      required = group.moduleGroupConfigurations.filter(value => value.confRequired === true);
      valid = required.filter(value => value.confValue !== null && value.confValue);
    });
    return this.groups.length > 0 && valid.length === required.length;
  }

  checkConfigValue(config: string): boolean {
    return config !== null && config !== '' && config !== undefined;
  }

  addChange(integrationConfig: UtmModuleGroupConfType) {
    if (integrationConfig.confKey === 'ipAddress') {
      this.invalidDomainOrIp = !this.isValidDomainOrIp(integrationConfig.confValue);
    }
    this.pendingChanges = true;
    const index = this.changes.keys
                            .findIndex(value =>
                              value.confName === integrationConfig.confName && value.groupId === integrationConfig.groupId);

    const config = {
      ...integrationConfig,
      confOptions: integrationConfig.confOptions ? JSON.stringify(integrationConfig.confOptions) : integrationConfig.confOptions,
      confVisibility: integrationConfig.confVisibility ? JSON.stringify(integrationConfig.confVisibility) :
        integrationConfig.confVisibility,
    };

    if (index === -1) {
      this.changes.keys.push(config);
    } else {
      this.changes.keys[index].confValue = config.confValue;
    }
    // this.configValidChange.emit(this.tenantGroupConfigValid());
  }

  cancelConfig(group: UtmModuleGroupType) {
    this.utmModuleGroupService.find(group.id).subscribe(response => {
      const index = this.groups.indexOf(group);
      if (index !== -1) {
        this.groups[index].moduleGroupConfigurations = response.body.moduleGroupConfigurations;
      }
      // tslint:disable-next-line:prefer-for-of
      for (let i = 0; i < this.changes.keys.length; i++) {
        if (this.changes.keys[i].groupId === group.id) {
          this.changes.keys.splice(i, 1);
        }
      }
      this.configValidChange.emit(this.tenantGroupConfigValid());
    });
  }

  pendingChangesForGroup(group: UtmModuleGroupType): boolean {
    return this.changes.keys.filter(value => value.groupId === group.id).length > 0;
  }

  pendingChangesForCollector(groups: UtmModuleGroupType[]): boolean {
    return groups.some(group => this.pendingChangesForGroup(group));
  }

  /*onFileUpload($event: any[], group: UtmModuleGroupType, integrationConfig: UtmModuleGroupConfType) {
    if (integrationConfig.confKey === 'jsonKey') {
      this.encryptService.encrypt(JSON.stringify($event[0])).subscribe(response => {
        const indexGroup = this.groups.findIndex(value => value.id === group.id);
        const indexConf = this.groups[indexGroup].moduleGroupConfigurations.findIndex(value => value.id === integrationConfig.id);
        this.groups[indexGroup].moduleGroupConfigurations[indexConf].confValue = response.body;
        this.addChange(integrationConfig);
      });
    }
  }*/

  onFileUpload($event: any[], group: UtmModuleGroupType, integrationConfig: UtmModuleGroupConfType) {
    if (integrationConfig.confKey === 'jsonKey') {
      const json = JSON.stringify($event[0]);

      const indexGroup = this.groups.findIndex(value => value.id === group.id);
      const indexConf = this.groups[indexGroup].moduleGroupConfigurations.findIndex(value => value.id === integrationConfig.id);

      this.groups[indexGroup].moduleGroupConfigurations[indexConf].confValue = json;

      this.addChange(integrationConfig);
    }
  }


  collectorValid(groups: UtmModuleGroupType[]) {
    return groups.every(group => this.tenantIsConfigValid(group));
  }

  collectorConfigValid(groups: UtmModuleGroupType[]) {
    return groups.some(group => this.tenantIsConfigValid(group));
  }

  cancelCollectorConfig(groups: UtmModuleGroupType []) {
   groups.forEach(group => this.cancelConfig(group));
  }

  saveCollectorConfig(collector: any, action = 'CREATE') {
    (this.config as CollectorConfiguration).saveCollector(collector)
      .subscribe(response => {
      this.savingConfig = false;
      this.pendingChanges = false;
      this.changes = {keys: [], moduleId: this.moduleId};
      this.configValidChange.emit(this.tenantGroupConfigValid());
      this.toast.showSuccessBottom('common.configurationSavedSuccessfully');
      this.activeModule();
    }, (err) => {
        if (err.status === 502) {
          this.toast.showWarning('appModule.groupConfig.saveCollectorWarningMessage',
            'appModule.groupConfig.saveCollectorWarningTitle');
          this.activeModule();
        } else {
          this.toast.showError('common.problem',
            'appModule.groupConfig.saveCollectorErrorMessage');
        }
    });
  }
  addConfig(collector: any) {
    const col = this.collectorList.find(c => c.hostname === collector.collector);
    const name = this.collectorService.generateUniqueName(collector.collector, collector.groups);
    this.utmModuleGroupService.create({
      description: this.translateService.instant('appModule.groupConfig.defaultDescription', {name}),
      moduleId: this.moduleId,
      name,
      collector: col.id
    }).subscribe(response => {
      this.getGroups().subscribe();
    }, () => {
    });
  }

  deleteCollectorConfig(collector: any) {
    const deleteModal = this.modalService.open(ModalConfirmationComponent, {centered: true});
    deleteModal.componentInstance.header = 'appModule.groupConfig.deleteCollectorTitle';
    deleteModal.componentInstance.message = 'appModule.groupConfig.deleteCollectorMessage';

    deleteModal.componentInstance.confirmBtnText = 'common.delete';
    deleteModal.componentInstance.confirmBtnIcon = 'icon-stack-cancel';
    deleteModal.componentInstance.confirmBtnType = 'delete';
    deleteModal.result.then(() => {
      if (collector && collector.collector !== '') {
        const collectorToSave = {
          ...collector,
          groups: []
        };
        this.deleteAction(collectorToSave);
      }
    });
  }

  showClose(group: UtmModuleGroupType, groups: UtmModuleGroupType[]) {

    const start = groups.length - 1;
    const index = groups.findIndex(g => g.id === group.id);

    if (group.id === groups[start].id) {
      return true;
    } else if (groups.length === 2) {
      return this.tenantIsConfigValid(groups[index + 1]) && !this.pendingChangesForGroup(groups[index + 1]);
    } else {
      return true;
    }
  }

  activeModule() {
    this.moduleChangeStatusBehavior.setStatus(!this.moduleChangeStatusBehavior.getLastStatus() ? true : null, true);
  }

  isValidDomainOrIp(value: string): boolean {
    const ipRegex = /^(?:\d{1,3}\.){3}\d{1,3}$/;
    const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-_]+\.)+[a-zA-Z]{2,}$/;
    return ipRegex.test(value) || domainRegex.test(value);
  }

  configHasChanges(id: any): boolean {
    return this.changes.keys.some(change => change.groupId === id);
  }

  isVisible(integrationConfig: UtmModuleGroupConfType): boolean {

    if (!integrationConfig.confVisibility) {
      return true;
    }

    const group = this.groups.find(g => g.id === integrationConfig.groupId);

    return group.moduleGroupConfigurations.some(c => c.confKey === integrationConfig.confVisibility.dependsOn
      && integrationConfig.confVisibility.values.includes(c.confValue));
  }

  onChange($event: { value: string; }, integrationConfig: UtmModuleGroupConfType) {

    const group = this.groups.find(g => g.id === integrationConfig.groupId);

    group.moduleGroupConfigurations.map(g => {
        if (g.confVisibility && g.confVisibility.dependsOn === integrationConfig.confKey
          && $event.value !== g.confValue) {
          g.confValue = null;
        }
    });

    this.addChange(integrationConfig);
  }


  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
