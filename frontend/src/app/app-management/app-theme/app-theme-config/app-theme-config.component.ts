import {Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {UtmToastService} from '../../../shared/alert/utm-toast.service';
import {ThemeChangeBehavior} from '../../../shared/behaviors/theme-change.behavior';
import {AppThemeLocationEnum} from '../../../shared/enums/app-theme-location.enum';
import {UtmAppThemeService} from '../../../shared/services/theme/utm-app-theme.service';
import {AppThemeType} from '../../../shared/types/theme/app-theme.type';

@Component({
  selector: 'app-app-theme-config',
  templateUrl: './app-theme-config.component.html',
  styleUrls: ['./app-theme-config.component.css']
})
export class AppThemeConfigComponent implements OnInit {
  @Input() theme: AppThemeType;
  place = AppThemeLocationEnum;
  saving = false;
  changed = false;

  constructor(private utmAppThemeService: UtmAppThemeService,
              private themeChangeBehavior: ThemeChangeBehavior,
              private utmToastService: UtmToastService,
              private translateService: TranslateService) {
  }

  ngOnInit() {
  }

  onUpload($event: any[]) {
  }

  onImageChange($event: any) {
    this.theme.userImg = $event;
    this.changed = true;
  }

  saveImage() {
    this.saving = true;
    this.utmAppThemeService.update(this.theme).subscribe(response => {
      this.utmToastService.showSuccessBottom('appManagement.theme.savedSuccessfully');
      this.themeChangeBehavior.$themeChange.next(true);
      this.saving = false;
      this.changed = false;
    }, error => {
      this.saving = false;
      this.utmToastService.showError('appManagement.theme.saveErrorTitle', 'appManagement.theme.saveErrorMessage');
    });
  }

  getDescription() {
    return this.translateService.instant(`appManagement.theme.descriptions.${this.theme.shortName.toLowerCase()}`);
  }
}
