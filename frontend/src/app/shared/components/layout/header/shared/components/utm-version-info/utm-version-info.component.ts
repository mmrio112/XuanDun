import {Component, Input} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {AppVersionInfo} from '../../../../../../types/updates/updates.type';

@Component({
  selector: 'app-utm-version-info',
  templateUrl: './utm-version-info.component.html',
  styleUrls: ['./utm-version-info.component.css']
})
export class UtmVersionInfoComponent {
  @Input('version') versionInfo: AppVersionInfo;

  constructor(private translateService: TranslateService) {}

  formatVersionInfo(versionInfo: AppVersionInfo): string {
    if (!versionInfo) {
      return '';
    }

    const version = this.formatVersion(versionInfo.version);
    const edition = this.formatEdition(versionInfo.edition);
    return `${version}-${edition}`;
  }

  private formatVersion(version: string): string {
    const normalized = (version || '').toLowerCase();

    if (normalized === 'dev') {
      return this.translateService.instant('common.versionLabels.dev');
    }

    if (normalized === 'prod' || normalized === 'production') {
      return this.translateService.instant('common.versionLabels.production');
    }

    return version || '';
  }

  private formatEdition(edition: string): string {
    const normalized = (edition || '').toLowerCase();

    if (normalized.includes('community')) {
      return this.translateService.instant('common.versionLabels.community');
    }

    if (normalized.includes('enterprise')) {
      return this.translateService.instant('common.versionLabels.enterprise');
    }

    return edition || '';
  }
}
