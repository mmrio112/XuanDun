export class SectionConfigType {
  description?: string;
  id?: 0;
  section?: string;
  shortName?: string;
}

export enum ApplicationConfigSectionEnum {
  SMS = 1,
  EMAIL = 2,
  TFA = 3,
  ALERTS = 4,
  DATE_SETTINGS = 5,
  INSTANCE_REGISTRATION = 6 ,
  SYSTEM_LICENSE = 7,
  INSTANCE_UPDATE_FREQUENCY = 8
}

export function getSectionTitleKey(section?: SectionConfigType | null): string {
  if (!section) {
    return '';
  }

  switch (section.id) {
    case ApplicationConfigSectionEnum.SMS:
      return 'appManagement.configSections.sms';
    case ApplicationConfigSectionEnum.EMAIL:
      return 'appManagement.configSections.email';
    case ApplicationConfigSectionEnum.TFA:
      return 'appManagement.configSections.tfa';
    case ApplicationConfigSectionEnum.ALERTS:
      return 'appManagement.configSections.alerts';
    case ApplicationConfigSectionEnum.DATE_SETTINGS:
      return 'appManagement.configSections.dateSettings';
    case ApplicationConfigSectionEnum.INSTANCE_REGISTRATION:
      return 'appManagement.configSections.instanceRegistration';
    case ApplicationConfigSectionEnum.SYSTEM_LICENSE:
      return 'appManagement.configSections.systemLicense';
    case ApplicationConfigSectionEnum.INSTANCE_UPDATE_FREQUENCY:
      return 'appManagement.configSections.instanceUpdateFrequency';
    default:
      return section.section || '';
  }
}

export function getSectionDescriptionKey(section?: SectionConfigType | null): string {
  if (!section) {
    return '';
  }

  switch (section.id) {
    case ApplicationConfigSectionEnum.SMS:
      return 'appManagement.configSectionDescriptions.sms';
    case ApplicationConfigSectionEnum.EMAIL:
      return 'appManagement.configSectionDescriptions.email';
    case ApplicationConfigSectionEnum.TFA:
      return 'appManagement.configSectionDescriptions.tfa';
    case ApplicationConfigSectionEnum.ALERTS:
      return 'appManagement.configSectionDescriptions.alerts';
    case ApplicationConfigSectionEnum.DATE_SETTINGS:
      return 'appManagement.configSectionDescriptions.dateSettings';
    case ApplicationConfigSectionEnum.INSTANCE_REGISTRATION:
      return 'appManagement.configSectionDescriptions.instanceRegistration';
    case ApplicationConfigSectionEnum.SYSTEM_LICENSE:
      return 'appManagement.configSectionDescriptions.systemLicense';
    case ApplicationConfigSectionEnum.INSTANCE_UPDATE_FREQUENCY:
      return 'appManagement.configSectionDescriptions.instanceUpdateFrequency';
    default:
      return '';
  }
}
