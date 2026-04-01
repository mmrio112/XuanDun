import {Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {TargetModel} from '../../../shared/model/target.model';

@Component({
  selector: 'app-target-detail',
  templateUrl: './target-detail.component.html',
  styleUrls: ['./target-detail.component.scss']
})
export class TargetDetailComponent implements OnInit {
  @Input() target: TargetModel;

  constructor(private translateService: TranslateService) {
  }

  ngOnInit() {
  }

  resolveSshCredential() {
    let credential = '';
    if (this.target.sshCredential.name !== null) {
      credential += this.target.sshCredential.name;
      if (this.target.sshCredential.port !== null) {
        credential += ' ' + this.translateService.instant('scannerConfig.targetDetail.onPort') + ' ' + this.target.sshCredential.port;
      }
    } else {
      credential = '';
    }
    return credential;
  }


}
