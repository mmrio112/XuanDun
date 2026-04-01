import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {TranslateService} from '@ngx-translate/core';
import {Subject} from 'rxjs';
import {takeUntil} from 'rxjs/operators';
import {UtmToastService} from '../../../../alert/utm-toast.service';
import {RestartApiBehavior} from '../../../../behaviors/restart-api.behavior';
import {
  DATE_FORMATS,
  DATE_SETTING_FORMAT_SHORT,
  DATE_SETTING_TIMEZONE_SHORT,
  formatTimezoneDisplayLabel,
  formatTimezoneGroupLabel,
  TIMEZONES
} from '../../../../constants/date-timezone-date.const';
import {UtmConfigParamsService} from '../../../../services/config/utm-config-params.service';
import {LocationService, SelectOption} from '../../../../services/location.service';
import {NetworkService} from '../../../../services/network.service';
import {TimezoneFormatService} from '../../../../services/utm-timezone.service';
import {VersionInfoService, VersionType} from '../../../../services/version/version-info.service';
import {ConfigDataTypeEnum, SectionConfigParamType} from '../../../../types/configuration/section-config-param.type';
import {ApplicationConfigSectionEnum, getSectionTitleKey, SectionConfigType} from '../../../../types/configuration/section-config.type';
import {
  translateConfigParamDescription,
  translateConfigParamLabel,
  translateConfigParamOption,
  translateSectionDescription
} from '../../../../util/app-config-translation.util';
import {ScheduleConfigValidator} from '../../../schedule-config/schedule-config.validator';
import {AppConfigDeleteConfirmComponent} from '../app-config-delete-confirm/app-config-delete-confirm.component';


@Component({
  selector: 'app-config-sections',
  templateUrl: './app-config-sections.component.html',
  styleUrls: ['./app-config-sections.component.css']
})
export class AppConfigSectionsComponent implements OnInit, OnDestroy {

  @Input() section: SectionConfigType;
  @Output() validConfigSection = new EventEmitter<boolean>();
  @Input() allowDeleteSection = false;
  @Output() changesApplied = new EventEmitter<boolean>();
  @Output() deleteSection = new EventEmitter<number>();
  configs: SectionConfigParamType[] = [];
  saving: any;
  configToSave: SectionConfigParamType[] = [];
  loading = true;
  timer: any;
  typing: any;
  configDataTypeEnum = ConfigDataTypeEnum;
  timezones: Array<{ label: string; timezone: string; zone: string }> = [];
  dateFormats = DATE_FORMATS;
  isCheckedEmailConfig = false;
  isCheckedTFAConfig = false;
  sectionType = ApplicationConfigSectionEnum;
  selectOptions: { [key: string]: SelectOption[] } = {};
  isLoading: { [key: string]: boolean } = {};
  destroy$ = new Subject<void>();
  isOnline = false;
  ConfigDataTypeEnum = ConfigDataTypeEnum;
  versionType = VersionType.COMMUNITY;
  VERSION_TYPE = VersionType;


  constructor(private utmConfigParamsService: UtmConfigParamsService,
              private modalService: NgbModal,
              private restartApiBehavior: RestartApiBehavior,
              private toastService: UtmToastService,
              private timezoneFormatService: TimezoneFormatService,
              private locationService: LocationService,
              private networkService: NetworkService,
              private versionInfoService: VersionInfoService,
              private translateService: TranslateService) {
  }


  ngOnInit() {
    this.buildTimezoneOptions();
    this.getConfigurations();
    this.changesApplied.emit(true);

    this.networkService.isOnline$
      .pipe(takeUntil(this.destroy$))
      .subscribe( isOnline => this.isOnline = isOnline);

    this.versionInfoService.versionType$
      .pipe(takeUntil(this.destroy$))
      .subscribe( versionType => this.versionType = versionType);

    this.translateService.onLangChange
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.buildTimezoneOptions());

  }

  getConfigurations() {
    this.loading = true;
    this.utmConfigParamsService.query({
      page: 0,
      size: 10000,
      'sectionId.equals': this.section.id,
      sort: 'id,asc'
    })
      .subscribe(response => {
        this.loading = false;
        this.configs = response.body;

        this.configs = this.configs.map(conf => {
          if(conf.confParamDatatype === ConfigDataTypeEnum.Cron) {
            conf.confParamValue = JSON.parse(conf.confParamValue);
          }
          return conf;
        });

        const countryList = this.configs.find(conf => conf.confParamDatatype === ConfigDataTypeEnum.CountryList);
        if (countryList) {
          this.loadSelectOptions(this.getName(countryList.confParamShort));
        }
        this.validConfigSection.emit(this.checkConfigValid());
      }, error => {
        this.toastService.showError('appManagement.errors.loadSectionsTitle',
          'appManagement.errors.loadSectionsMessage');
      });
  }

  saveConfig() {
    this.checkedEmailConfig(false);
    this.saving = true;
    if (this.checkConfigValid()) {
      const config = this.configToSave.map(conf => {
        conf.confParamValue = this.serializeConfigValue(conf);
        return conf;
      });
      this.utmConfigParamsService.update(config).subscribe(response => {

          if (this.detectRequiredRestart()) {
            this.restartApiBehavior.$restartSignal.next(true);
          }
          this.saving = false;

          this.validConfigSection.emit(this.checkConfigValid());
          this.changesApplied.emit(true);

          this.toastService.showSuccessBottom('common.configurationSavedSuccessfully');
          this.refreshTimeSettings();
          this.configToSave = [];
        },
        error => {
          this.saving = false;
          if (error.status === 412) {
            this.toastService.showError('appManagement.errors.mfaEmailRequiredTitle',
              'appManagement.errors.mfaEmailRequiredMessage');
          } else {
            this.toastService.showError('common.error', 'common.configurationSaveFailed');
          }
        });
    } else {
      this.toastService.showWarning('common.requiredConfigWarning', 'common.warning');
    }
  }

  detectRequiredRestart(): boolean {
    return this.configToSave.findIndex(value => value.confParamRestartRequired === true) > -1;
  }

  saveSectionConfig(value: any, conf: SectionConfigParamType) {
    conf.confParamValue = value;
    const indexConfig = this.configToSave.findIndex(val => val.id === conf.id);
    if (indexConfig !== -1) {
      this.configToSave[indexConfig] = conf;
    } else {
      this.configToSave.push(conf);
    }
    this.validConfigSection.emit(this.checkConfigValid());
    this.changesApplied.emit(false);
  }

  /*checkConfigValid(): boolean {
    let valid = true;
    for (const conf of this.configs) {
      if (conf.confParamRequired || (conf.confParamRegexp && conf.confParamDatatype === ConfigDataTypeEnum.EmailList)) {
        const validateConf = this.checkConfigValue(conf);
        if (!validateConf) {
          valid = validateConf;
        }
      }
    }
    return valid;
  }*/

  checkConfigValid(): boolean {
    for (const conf of this.configs) {
      if (conf.confParamRequired || (conf.confParamRegexp && conf.confParamDatatype === ConfigDataTypeEnum.EmailList)) {
        if (!this.checkConfigValue(conf)) {
          return false;
        }
      }
    }
    return true;
  }

  checkConfigValue(config: SectionConfigParamType): boolean {
    switch (config.confParamDatatype) {
      case ConfigDataTypeEnum.EmailList:
        return this.isValid(config);

      case ConfigDataTypeEnum.Cron:
        return ScheduleConfigValidator.isValid(config.confParamValue);

      default:
        return this.isValidConfig(config);
    }
  }

  isValidConfig(config: SectionConfigParamType): boolean {
    if (config.confParamRegexp) {
      return this.isValid(config);
    }

    return config.confParamValue !== null && config.confParamValue !== '' && config.confParamValue !== undefined;
  }

  save($event: any, conf: SectionConfigParamType) {
    this.typing = true;
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      this.saveSectionConfig($event, conf);
      this.typing = false;
    }, 1000);
  }

  deleteConfig() {
    const modal = this.modalService.open(AppConfigDeleteConfirmComponent, {centered: true});
    modal.componentInstance.section = this.section;
    modal.componentInstance.acceptDelete.subscribe(() => {
      this.deleteSection.emit(this.section.id);
    });
  }

  async refreshTimeSettings() {
    const index = this.configToSave
      .findIndex(value => value.confParamShort === DATE_SETTING_TIMEZONE_SHORT
        || value.confParamShort === DATE_SETTING_FORMAT_SHORT);
    if (index !== -1) {
      await this.timezoneFormatService.loadTimezoneAndFormat();
    }
  }

  isValid(conf: SectionConfigParamType) {
    return new RegExp(conf.confParamRegexp).test(conf.confParamValue);
  }

  getConfigToSaveValue(shortName: string): string {
    const index = this.configToSave
      .findIndex(value => value.confParamShort === shortName);
    if (index !== -1) {
      return this.configToSave[index].confParamValue;
    } else {
      return null;
    }
  }

  checkedEmailConfig(event: boolean) {
    this.isCheckedEmailConfig = event;
  }

  checkedTFAConfig(event: boolean) {
    this.isCheckedTFAConfig = event;
  }

  isPasswordSet() {
    const conf = this.configToSave.find(conf => conf.confParamShort === 'utmstack.mail.password');
    return this.configToSave.length > 0 &&  conf && conf.confParamValue !== '';
  }

  loadSelectOptions(controlName: string): void {
    this.isLoading[controlName] = true;

    this.locationService.getCountries().subscribe(
      (response) => {
        if (response.body) {
          this.selectOptions[controlName] = response.body;
        } else {
          this.selectOptions[controlName] = [];
        }
        this.isLoading[controlName] = false;
      },
      (error) => {
        this.selectOptions[controlName] = [];
        this.isLoading[controlName] = false;
      }
    );
  }

  getSelectOptions(controlName: string): SelectOption[] {
    return this.selectOptions[controlName] || [];
  }

  getName(name: string): string {
    return name.split('.').pop()!;
  }

  copyCode(config: SectionConfigParamType) {
    const selBox = document.createElement('textarea');
    const copyText = config.confParamValue;
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = copyText;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');

    document.body.removeChild(selBox);
    this.toastService.showSuccessBottom('common.copiedToClipboard');
  }

  checkDisable(conf: SectionConfigParamType) {
    if (conf.section.id === this.sectionType.INSTANCE_REGISTRATION) {
        return conf.confParamShort === 'utmstack.instance.contact_email' || conf.confParamShort === 'utmstack.instance.organization'
          || conf.confParamShort === 'utmstack.instance.country' || conf.confParamShort === 'utmstack.instance.data';

    } else if (conf.section.id === this.sectionType.SYSTEM_LICENSE) {
        return !this.isOnline;
    }

    return false;
  }

  allowCopy(conf: SectionConfigParamType) {
    return conf.confParamShort === 'utmstack.instance.data';
  }

  getConfigs() {

    this.configs = this.configs.filter(c => c.confParamShort !== 'utmstack.tfa.enable');

    if (this.isOnline && this.section.id === this.sectionType.INSTANCE_REGISTRATION) {
        return this.configs.filter( c => c.confParamShort !== 'utmstack.instance.auth');
    } else {
      return this.configs;
    }
  }

  serializeConfigValue(conf: SectionConfigParamType): string {
    if (conf.confParamDatatype === ConfigDataTypeEnum.Cron) {
      return JSON.stringify(conf.confParamValue);
    }
    return conf.confParamValue;
  }

  sectionTitleKey(section: SectionConfigType): string {
    return getSectionTitleKey(section);
  }

  sectionDescription(section: SectionConfigType): string {
    return translateSectionDescription(section, (key: string) => this.translateService.instant(key));
  }

  paramLabel(conf: SectionConfigParamType): string {
    return translateConfigParamLabel(conf, (key: string) => this.translateService.instant(key));
  }

  paramDescription(conf: SectionConfigParamType): string {
    return translateConfigParamDescription(conf, (key: string) => this.translateService.instant(key));
  }

  paramOptionLabel(conf: SectionConfigParamType, option: string): string {
    return translateConfigParamOption(conf, option, (key: string) => this.translateService.instant(key));
  }

  private buildTimezoneOptions() {
    const translate = (key: string) => this.translateService.instant(key);
    this.timezones = TIMEZONES.map(({timezone}) => ({
      timezone,
      label: formatTimezoneDisplayLabel(timezone, translate),
      zone: formatTimezoneGroupLabel(timezone, translate)
    }));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
