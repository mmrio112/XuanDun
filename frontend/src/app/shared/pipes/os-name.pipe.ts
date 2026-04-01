import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Pipe({
  name: 'appOsName',
  pure: false
})
export class OsNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(os: string): string {
    if (!os) {
      return '';
    }

    const translationKey = this.resolveTranslationKey(os);
    if (translationKey) {
      const translated = this.translateService.instant(translationKey);
      if (translated !== translationKey) {
        return translated;
      }
    }

    return this.toTitleCase(os);
  }

  private resolveTranslationKey(os: string): string {
    const normalized = os.toLowerCase();
    if (normalized.includes('windows')) {
      return 'asset.agentInfo.platforms.windows';
    }
    if (normalized.includes('linux')) {
      return 'asset.agentInfo.platforms.linux';
    }
    if (normalized.includes('mac')) {
      return 'asset.agentInfo.platforms.macos';
    }
    if (normalized.includes('unknown') || normalized.includes('possible conflict')) {
      return 'asset.agentInfo.platforms.unknown';
    }

    return '';
  }

  private toTitleCase(value: string): string {
    return value
      .split(/(\s+)/)
      .map(part => {
        if (/^\s+$/.test(part) || /^[A-Z0-9&._/-]+$/.test(part)) {
          return part;
        }

        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
      })
      .join('');
  }
}
