import {Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import { FormGroup } from '@angular/forms';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {UtmToastService} from '../../shared/alert/utm-toast.service';
import {
  ModalConfirmationComponent
} from '../../shared/components/utm/util/modal-confirmation/modal-confirmation.component';
import {
  IdentityProviderModalComponent
} from './shared/components/identity-provider-modal/identity-provider-modal.component';
import {UtmIdentityProvider} from './shared/models/utm-identity-provider.model';
import {UtmIdentityProviderService} from './shared/services/utm-identity-provider.service';

@Component({
  selector: 'app-identity-provider-config',
  templateUrl: './identity-provider.component.html',
  styleUrls: ['./identity-provider.component.scss']
})
export class IdentityProviderComponent implements OnInit {
  providers: UtmIdentityProvider[] = [];
  providerForm: FormGroup;
  showModal = false;
  editMode = false;
  loading = false;
  selectedProvider: UtmIdentityProvider | null = null;

  constructor(
    private modalService: NgbModal,
    private providerService: UtmIdentityProviderService,
    private toast: UtmToastService,
    private translateService: TranslateService) {
  }

  ngOnInit(): void {
    this.loadProviders();
  }

  loadProviders(): void {
    this.loading = true;
    this.providerService.query({page: 0, size: 10}).subscribe({
      next: (res) => {
        this.providers = res.body || [];
        this.loading = false;
      },
      error: () => {
        this.toast.showError('appManagement.identityProvider.loadErrorTitle',
          'appManagement.identityProvider.loadErrorMessage');
        this.loading = false;
      }
    });
  }

  openModal(provider?: UtmIdentityProvider): void {
    const modalRef = this.modalService.open(IdentityProviderModalComponent, {
      size: 'lg',
      centered: true,
    });

    modalRef.componentInstance.provider = provider;
    modalRef.componentInstance.editMode = !!provider;
    modalRef.componentInstance.providers = this.providers.length ? this.providers : [];

    modalRef.result.then(
      (result) => {
        if (result) {
          this.loadProviders();
        }
      },
      () => {
        // Modal dismissed
      }
    );
  }

  deleteProvider(provider: UtmIdentityProvider): void {
    const deleteModalRef = this.modalService.open(ModalConfirmationComponent, {centered: true});

    deleteModalRef.componentInstance.header = 'appManagement.identityProvider.deleteTitle';
    deleteModalRef.componentInstance.message = 'appManagement.identityProvider.deleteMessage';
    deleteModalRef.componentInstance.messageParams = {
      providerType: this.getProviderTypeLabel(provider.providerType)
    };
    deleteModalRef.componentInstance.confirmBtnText = 'common.delete';
    deleteModalRef.componentInstance.confirmBtnIcon = 'icon-database-remove';
    deleteModalRef.componentInstance.confirmBtnType = 'delete';
    deleteModalRef.result.then(() => {

      this.providerService.delete(provider.id).subscribe({
        next: () => {
          this.toast.showSuccessBottom('appManagement.identityProvider.deletedSuccessfully');
          this.loadProviders();
        },
        error: () => {
          this.toast.showError('appManagement.identityProvider.deleteErrorTitle',
            'appManagement.identityProvider.deleteErrorMessage');
        }
      });

    });
  }

  toggleActive(provider: UtmIdentityProvider): void {
    this.providerService.update(provider.id, provider, null, null).subscribe({
      next: () => {
        this.toast.showSuccessBottom(provider.active
          ? 'appManagement.identityProvider.activatedSuccessfully'
          : 'appManagement.identityProvider.deactivatedSuccessfully');
        this.loadProviders();
      },
      error: () => {
        this.toast.showError('common.error', 'appManagement.identityProvider.updateErrorMessage');
      }
    });
  }

  private getProviderTypeLabel(providerType: string): string {
    return this.translateService.instant(`appManagement.identityProvider.providerTypes.${providerType.toLowerCase()}`);
  }
}
