import {Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {ElasticFilterType} from '../../../../shared/types/filter/elastic-filter.type';
import {IncidentResponseRuleHistoryService} from '../../services/incident-response-rule-history.service';
import {IncidentRuleType} from '../../type/incident-rule.type';
import {IraHistoryType} from '../../type/ira-history.type';

@Component({
  selector: 'app-ira-history',
  templateUrl: './ira-history.component.html',
  styleUrls: ['./ira-history.component.css']
})
export class IraHistoryComponent implements OnInit {
  @Input() incidentRule: IncidentRuleType;
  incidentRulesHistory: IraHistoryType[] = [];

  loading = true;

  constructor(private incidentResponseRuleHistoryService: IncidentResponseRuleHistoryService,
              private translateService: TranslateService) {
  }

  ngOnInit() {
    this.getHistory();
  }

  getHistory() {
    this.incidentResponseRuleHistoryService.query({page: 0, size: 1000, 'ruleId.equals': this.incidentRule.id, sort: 'createdDate,desc'})
      .subscribe(response => {
        if (response.body) {
          this.incidentRulesHistory = response.body;
          this.loading = false;
        }
      });
  }

  describeChange(currentRule: IraHistoryType): string {
    const index = this.incidentRulesHistory.findIndex(value => value.id === currentRule.id);
    const rule = this.incidentRulesHistory[index].previousState;
    let nextRule;
    const changes: string[] = [];
    if (this.incidentRulesHistory[index + 1]) {
      nextRule = this.incidentRulesHistory[index + 1].previousState;

      if (rule.name !== nextRule.name) {
        changes.push(this.translateService.instant('incidentResponse.history.ruleHistory.changedName', {
          from: nextRule.name,
          to: rule.name
        }));
      }
      if (rule.description !== nextRule.description) {
        changes.push(this.translateService.instant('incidentResponse.history.ruleHistory.changedDescription', {
          from: nextRule.description,
          to: rule.description
        }));
      }
      // Compare conditions array
      if (JSON.stringify(rule.conditions) !== JSON.stringify(nextRule.conditions)) {
        changes.push(this.translateService.instant('incidentResponse.history.ruleHistory.changedConditions'));
      }
      if (rule.command !== nextRule.command) {
        changes.push(this.translateService.instant('incidentResponse.history.ruleHistory.changedCommand', {
          from: nextRule.command,
          to: rule.command
        }));
      }
      if (rule.active !== nextRule.active) {
        changes.push(this.translateService.instant('incidentResponse.history.ruleHistory.changedActiveStatus', {
          from: this.resolveStatus(nextRule.active),
          to: this.resolveStatus(rule.active)
        }));
      }
      if (JSON.stringify(rule.excludedAgents) !== JSON.stringify(nextRule.excludedAgents)) {
        changes.push(this.translateService.instant('incidentResponse.history.ruleHistory.changedExcludedAgents'));
      }
      if (rule.agentPlatform !== nextRule.agentPlatform) {
        changes.push(this.translateService.instant('incidentResponse.history.ruleHistory.changedAgentPlatform', {
          from: this.resolvePlatformLabel(nextRule.agentPlatform),
          to: this.resolvePlatformLabel(rule.agentPlatform)
        }));
      }
      if (changes.length > 0) {
        return this.translateService.instant('incidentResponse.history.ruleHistory.madeChanges', {
          user: rule.lastModifiedBy,
          changes: changes.join(', ')
        });
      }
    } else {
      return this.translateService.instant('incidentResponse.history.ruleHistory.createdRule', {
        user: rule.createdBy,
        name: rule.name,
        description: rule.description,
        conditions: JSON.stringify(rule.conditions),
        command: rule.command,
        status: this.resolveStatus(rule.active),
        platform: this.resolvePlatformLabel(rule.agentPlatform),
        excludedAgents: rule.excludedAgents || this.translateService.instant('common.none')
      });
    }
  }

  areFilterTypesEqual(a: ElasticFilterType[], b: ElasticFilterType[]): boolean {
    if (a.length !== b.length) {
      return false;
    }

    for (let i = 0; i < a.length; i++) {
      if (a[i].label !== b[i].label || a[i].field !== b[i].field || a[i].value !== b[i].value) {
        return false;
      }
    }

    return true;
  }

  private resolveStatus(active: boolean): string {
    return active ? this.translateService.instant('common.active') : this.translateService.instant('common.inactive');
  }

  private resolvePlatformLabel(platform: string): string {
    const safePlatform = (platform || '').toLowerCase();
    switch (safePlatform) {
      case 'windows':
        return this.translateService.instant('incidentResponse.agentInfo.platforms.windows');
      case 'linux':
        return this.translateService.instant('incidentResponse.agentInfo.platforms.linux');
      case 'macos':
        return this.translateService.instant('incidentResponse.agentInfo.platforms.macos');
      default:
        return platform || this.translateService.instant('common.none');
    }
  }

}
