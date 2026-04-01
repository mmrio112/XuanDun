import {Component} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {JhiEventManager} from 'ng-jhipster';
import {User} from '../../../core/user/user.model';
import {UserService} from '../../../core/user/user.service';
import {UtmToastService} from '../../../shared/alert/utm-toast.service';

@Component({
  selector: 'app-ser-mgmt-delete-dialog',
  templateUrl: './user-management-delete-dialog.component.html'
})
export class UserMgmtDeleteDialogComponent {
  user: User;

  constructor(private userService: UserService,
              public activeModal: NgbActiveModal,
              private eventManager: JhiEventManager,
              private utmToast: UtmToastService) {
  }

  clear() {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(login: string) {
    this.userService.delete(login).subscribe(() => {
      this.eventManager.broadcast({
        name: 'userListModification',
        content: 'Deleted a user'
      });
      this.utmToast.showSuccessBottom('userManagement.deletedSuccessfully');
      this.activeModal.close(true);
    }, (error: HttpErrorResponse) => {
      if (error.status === 400) {
        this.utmToast.showError('common.error', 'userManagement.deleteLastAdminBlocked');
        return;
      }
      this.utmToast.showError('common.error', 'userManagement.deleteUserErrorMessage');
    });
  }
}
