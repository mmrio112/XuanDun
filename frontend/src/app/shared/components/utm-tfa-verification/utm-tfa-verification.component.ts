import {Component, Input} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {TfaMethod, TfaService} from '../../services/tfa/tfa.service';

@Component({
  selector: 'app-utm-tfa-verification',
  templateUrl: './utm-tfa-verification.component.html',
  styleUrls: ['./utm-tfa-verification.component.css']
})
export class UtmTfaVerificationComponent {

  @Input() method: TfaMethod;
  @Input() qrCodeUrl?: string;
  @Input() expiresInSeconds = 300;

  code = '';
  verifying = false;
  errorMessage = '';
  readonly TfaMethod = TfaMethod;
  codeVerified = false;

  constructor(private tfaService: TfaService,
              private activeModal: NgbActiveModal) {}

  onSubmit() {
    this.verifying = true;
    this.tfaService.verifyTfa({
      method: this.method,
      code: this.code
    }).subscribe(response => {
      this.verifying = false;
      this.errorMessage = !response.valid ? 'tfa.verification.invalidCode' : response.expired ? 'tfa.verification.expiredCode' : '';
      if (response.valid) {
        this.showSuccessState();
      }
    }, error => {
      this.verifying = false;
      this.errorMessage = 'tfa.verification.error';
    });

  }

  showSuccessState() {
    this.codeVerified = true;
  }

  saveConfiguration() {
    this.activeModal.close(true);
  }

  resendCode() {
  }

  onExpire() {
    this.errorMessage = 'tfa.verification.expiredRequestNew';
  }
}
