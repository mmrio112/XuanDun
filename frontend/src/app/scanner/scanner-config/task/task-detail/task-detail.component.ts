import {Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {TaskModel} from '../../../shared/model/task.model';
import {TaskElementViewResolverService} from '../shared/services/task-element-view-resolver.service';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.scss']
})
export class TaskDetailComponent implements OnInit {
  @Input() task: TaskModel;

  private readonly preferenceKeyByScannerName: {[key: string]: string} = {
    in_assets: 'scannerConfig.taskCreate.addResultToAssets',
    assets_apply_overrides: 'scannerConfig.taskCreate.applyOverrides',
    assets_min_qod: 'scannerConfig.taskCreate.minQod',
    auto_delete: 'scannerConfig.taskCreate.autoDeleteReports',
    auto_delete_data: 'scannerConfig.taskCreate.autoDeleteData',
    source_iface: 'scannerConfig.taskCreate.networkSourceInterface',
    max_checks: 'scannerConfig.taskCreate.maxExecutedNvtsPerHost',
    max_hosts: 'scannerConfig.taskCreate.maximumScannedHosts'
  };

  private readonly preferenceKeyByName: {[key: string]: string} = {
    'Add result to assets?': 'scannerConfig.taskCreate.addResultToAssets',
    'Apply Overrides?': 'scannerConfig.taskCreate.applyOverrides',
    'Min QoD': 'scannerConfig.taskCreate.minQod',
    'Auto Delete Reports?': 'scannerConfig.taskCreate.autoDeleteReports',
    'Auto Delete Data?': 'scannerConfig.taskCreate.autoDeleteData',
    'Network Source Interface': 'scannerConfig.taskCreate.networkSourceInterface',
    'Max executed NVTs per host': 'scannerConfig.taskCreate.maxExecutedNvtsPerHost',
    'Maximum scanned hosts': 'scannerConfig.taskCreate.maximumScannedHosts'
  };

  constructor(
    public taskElementViewResolverService: TaskElementViewResolverService,
    private translateService: TranslateService) {
  }

  ngOnInit() {
  }

  resolvePreferenceName(preference: {name?: string; scannerName?: string}): string {
    const fallback = preference.name || preference.scannerName || '-';
    const key = this.preferenceKeyByScannerName[preference.scannerName]
      || this.preferenceKeyByName[preference.name];

    if (!key) {
      return fallback;
    }

    const translated = this.translateService.instant(key);
    return translated === key ? fallback : translated;
  }

}
