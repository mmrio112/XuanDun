import {Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {ALERT_FIELDS} from '../../../../../shared/constants/alert/alert-field.constant';
import {FILTER_OPERATORS} from '../../../../../shared/constants/filter-operators.const';
import {ElasticOperatorsEnum} from '../../../../../shared/enums/elastic-operators.enum';
import {AlertRuleType} from '../../../alert-rules/alert-rule.type';

@Component({
  selector: 'app-alert-rule-detail',
  templateUrl: './alert-rule-detail.component.html',
  styleUrls: ['./alert-rule-detail.component.scss']
})
export class AlertRuleDetailComponent implements OnInit {
  @Input() rule: AlertRuleType;

  constructor(private translateService: TranslateService) { }

  ngOnInit() {
  }

  getFieldName(field: string): string {
    const foundField = ALERT_FIELDS.find(value => value.field === field);
    return foundField ? foundField.label : field;
  }

  getFilterName(operator: ElasticOperatorsEnum): string {
    const indxOpe = FILTER_OPERATORS.findIndex(value => value.operator === operator);
    if (indxOpe !== -1) {
      return this.translateService.instant(FILTER_OPERATORS[indxOpe].name);
    } else {
      return operator;
    }
  }


}
