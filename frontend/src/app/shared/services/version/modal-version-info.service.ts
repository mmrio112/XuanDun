import {Injectable} from '@angular/core';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {ModalConfirmationComponent} from '../../components/utm/util/modal-confirmation/modal-confirmation.component';

@Injectable({
  providedIn: 'root'
})
export class ModalVersionInfoService {

  constructor(private modalService: NgbModal) {}

  showVersionInfo() {
    const modalSource = this.modalService.open(ModalConfirmationComponent, { centered: true });

    modalSource.componentInstance.header = 'appModule.enterpriseIntegration.title';
    modalSource.componentInstance.message = 'appModule.enterpriseIntegration.detailHtml';
    modalSource.componentInstance.confirmBtnText = 'common.ok';
    modalSource.componentInstance.confirmBtnIcon = 'icon-info';
    modalSource.componentInstance.confirmBtnType = 'default';
    modalSource.componentInstance.hideBtnCancel = true;

    modalSource.result.then(() => {
      // optional callback logic
    });
  }
}
