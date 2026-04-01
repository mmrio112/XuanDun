import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {AccountService} from '../../../../../../../core/auth/account.service';
import {UtmToastService} from '../../../../../../alert/utm-toast.service';
import {UtmConfigEmailCheckService} from '../../../../../../services/config/utm-config-email-check.service';
import {SectionConfigParamType} from '../../../../../../types/configuration/section-config-param.type';

@Component({
  selector: 'app-utm-email-conf-check',
  templateUrl: './utm-email-conf-check.component.html',
  styleUrls: ['./utm-email-conf-check.component.css']
})
export class UtmEmailConfCheckComponent implements OnInit {
  @Input() validConfig: boolean;
  @Input() emailConfig: SectionConfigParamType[] = [];
  @Input() configToSave: SectionConfigParamType[] = [];
  @Output() isChecked = new EventEmitter<boolean>();
  checking: any;
  email: string;

  constructor(private utmConfigEmailCheckService: UtmConfigEmailCheckService,
              private accountService: AccountService,
              private utmToastService: UtmToastService) {
  }

  ngOnInit() {
  }

  testConfig() {
    this.checking = true;
    this.accountService.identity().then(account => {
      this.utmConfigEmailCheckService.checkEmail(this.configToSave).subscribe(() => {
        this.checking = false;
        this.utmToastService.showSuccessBottom('common.emailTestSent', {email: account.email});
        this.isChecked.next(true);
      }, (error) => {
        this.checking = false;
        if (error.status === 400) {
          console.error('Error sending test email', error);
          this.utmToastService.showError('common.error',
            'common.emailTestFailedCheckConfig');
        } else {
          this.utmToastService.showError('common.error',
            'common.emailTestFailedContactSupport');
        }
        this.isChecked.next(false);
      });
    });
  }

  getSectionParameterValue(paramShort: string) {
    if (paramShort === 'utmstack.mail.password') {
      return this.configToSave.find(conf => conf.confParamShort === paramShort).confParamValue;
    }
    return this.emailConfig.find(conf => conf.confParamShort === paramShort).confParamValue;
  }
}
