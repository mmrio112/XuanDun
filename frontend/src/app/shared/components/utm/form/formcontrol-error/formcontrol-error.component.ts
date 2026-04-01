import {Component, Input, OnInit} from '@angular/core';
import {AbstractControl} from '@angular/forms';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-formcontrol-error',
  templateUrl: './formcontrol-error.component.html',
  styleUrls: ['./formcontrol-error.component.scss']
})
export class FormcontrolErrorComponent implements OnInit {
  @Input() formcontrol: AbstractControl;
  @Input() label: string;

  constructor(private translateService: TranslateService) {
  }

  ngOnInit() {
  }

  getErrors(): string {
    let html = '';
    if (!this.formcontrol.valid) {
      Object.keys(this.formcontrol.errors).forEach((key) => {
        if (key === 'required') {
          if (this.label) {
            html += '<span>' + this.translateService.instant('validation.requiredField', {field: this.label}) + '</span></br>';
          } else {
            html += '<span>' + this.translateService.instant('validation.required') + '</span></br>';
          }
        }
        if (key === 'pattern' || key === 'min' || key === 'max') {
          if (this.label) {
            html += '<span>' + this.translateService.instant('validation.invalidField', {field: this.label}) + '</span></br>';
          } else {
            html += '<span>' + this.translateService.instant('validation.invalid') + '</span></br>';
          }
        }
      });
    }
    return html;
  }
}
