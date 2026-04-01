import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {NgbActiveModal, NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {User} from '../../../core/user/user.model';
import {UserService} from '../../../core/user/user.service';
import {UtmToastService} from '../../../shared/alert/utm-toast.service';
import {ContactUsComponent} from '../../../shared/components/contact-us/contact-us.component';
import {DEMO_URL} from '../../../shared/constants/global.constant';
import {AppLanguageService} from "../../../shared/services/language/app-language.service";


@Component({
  selector: 'app-user-mgmt-update',
  templateUrl: './user-management-update.component.html',
  styleUrls: ['./user-managment-update.component.scss']
})
export class UserMgmtUpdateComponent implements OnInit {
  @Input() user: User;
  @Output() userChange = new EventEmitter<string>();
  languages = [
    {value: 'zh', label: 'common.chinese'},
    {value: 'en', label: 'common.english'}
  ];
  authorities: any[];
  isSaving: boolean;
  creating = false;

  constructor(private userService: UserService,
              public activeModal: NgbActiveModal,
              private utmToast: UtmToastService,
              private modalService: NgbModal) {
  }

  ngOnInit() {
    this.isSaving = false;
    this.authorities = [];
    this.userService.authorities().subscribe(authorities => {
      this.authorities = authorities;
    });
    if (!this.user) {
      this.user = new User();
    }
    this.user.langKey = this.normalizeLanguage(this.user.langKey);
  }

  previousState() {
    window.history.back();
  }

  save() {
    if (!window.location.href.includes(DEMO_URL)) {
      this.isSaving = true;
      this.user.langKey = this.normalizeLanguage(this.user.langKey);
      if (this.user.id !== null) {
        this.userService.update(this.user)
          .subscribe(response => this.onSaveSuccess(response, 'update'),
            (error) => this.onSaveError(error, 'update'));
      } else {
        this.userService.create(this.user)
          .subscribe(response => this.onSaveSuccess(response, 'create'),
            (error) => this.onSaveError(error, 'create'));
      }
    } else {
      this.modalService.open(ContactUsComponent, {centered: true});
    }
  }

  addRol(roleadmin: string) {
  }

  private onSaveSuccess(result, type) {
    this.isSaving = false;
    if (type === 'update') {
      this.utmToast.showSuccessBottom('userManagement.updatedSuccessfully');
    } else {
      this.utmToast.showSuccessBottom('userManagement.createdSuccessfully');
    }
    this.activeModal.close();
    this.userChange.emit('changed');
  }

  private onSaveError(error, type) {
    this.isSaving = false;

    if (error.status === 400) {
      this.utmToast.showError('common.error', 'userManagement.adminRoleRemovalProhibited');
    } else {
      this.utmToast.showError('common.problem', 'userManagement.loginOrEmailInUse');
    }
  }

  private normalizeLanguage(language?: string): string {
    const normalized = (language || '').toLowerCase();
    return normalized.startsWith('en') ? 'en' : AppLanguageService.DEFAULT_LANGUAGE;
  }
}
