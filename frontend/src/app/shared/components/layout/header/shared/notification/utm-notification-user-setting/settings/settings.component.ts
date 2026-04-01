import {Component, OnInit, ViewChild} from '@angular/core';
import {NgbActiveModal, NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {AccountService} from '../../../../../../../../core/auth/account.service';
import {User} from '../../../../../../../../core/user/user.model';
import {UtmToastService} from '../../../../../../../alert/utm-toast.service';
import {DEMO_URL} from '../../../../../../../constants/global.constant';
import {ContactUsComponent} from '../../../../../../contact-us/contact-us.component';
import {NgModel} from "@angular/forms";
import {AppLanguageService} from "../../../../../../../services/language/app-language.service";


@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {
  error: string;
  success: string;
  settingsAccount: User;
  languages = [
    {value: 'zh', label: 'common.chinese'},
    {value: 'en', label: 'common.english'}
  ];
  @ViewChild('emailInput') emailInput: NgModel;

  constructor(private accountService: AccountService,
              public activeModal: NgbActiveModal,
              private utmToast: UtmToastService,
              private ngbModalService: NgbModal) {
  }

  ngOnInit() {
    this.accountService.identity().then(account => {
      this.settingsAccount = this.copyAccount(account);
    });
  }

  save() {
    if (!window.location.href.includes(DEMO_URL)) {
      this.settingsAccount.langKey = this.normalizeLanguage(this.settingsAccount.langKey);
      this.accountService.save(this.settingsAccount).subscribe(
        () => {
          this.error = null;
          this.success = 'OK';
          this.accountService.identity(true).then(account => {
            this.settingsAccount = this.copyAccount(account);
            this.utmToast.showSuccessBottom('settings.updatedSuccessfully');
            this.activeModal.close();
          });
        },
        (error) => {
          this.success = null;
          this.error = 'ERROR';
          if (error.error && error.error.detail && error.error.detail.includes('Email is already in use')) {
            this.emailInput.control.setErrors({emailInUse: true});
          } else {
            this.utmToast.showError('common.problem', 'settings.updateFailed');
          }
        }
      );
    } else {
      this.ngbModalService.open(ContactUsComponent, {centered: true});
    }
  }

  copyAccount(account) {
    return {
      activated: account.activated,
      email: account.email,
      firstName: account.firstName,
      langKey: this.normalizeLanguage(account.langKey),
      lastName: account.lastName,
      login: account.login,
      imageUrl: account.imageUrl
    };
  }

  private normalizeLanguage(language?: string | null): string {
    const normalized = (language || '').toLowerCase();
    return normalized.startsWith('en') ? 'en' : AppLanguageService.DEFAULT_LANGUAGE;
  }
}
