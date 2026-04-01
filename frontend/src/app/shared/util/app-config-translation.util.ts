import {SectionConfigParamType} from '../types/configuration/section-config-param.type';
import {getSectionDescriptionKey, SectionConfigType} from '../types/configuration/section-config.type';

type TranslateResolver = (key: string) => string;

function translateWithFallback(translate: TranslateResolver, key: string, fallback: string): string {
  const translated = translate(key);
  return translated && translated !== key ? translated : fallback;
}

function resolveParamBaseKey(conf: SectionConfigParamType): string | null {
  return conf && conf.confParamShort ? `appManagement.configParams.${conf.confParamShort}` : null;
}

export function translateConfigParamLabel(conf: SectionConfigParamType, translate: TranslateResolver): string {
  const key = resolveParamBaseKey(conf);
  return key ? translateWithFallback(translate, `${key}.label`, conf.confParamLarge || '') : (conf.confParamLarge || '');
}

export function translateConfigParamDescription(conf: SectionConfigParamType, translate: TranslateResolver): string {
  const key = resolveParamBaseKey(conf);
  return key ? translateWithFallback(translate, `${key}.description`, conf.confParamDescription || '') : (conf.confParamDescription || '');
}

export function translateConfigParamOption(conf: SectionConfigParamType, option: string, translate: TranslateResolver): string {
  if (!conf || !conf.confParamShort) {
    return option;
  }

  return translateWithFallback(
    translate,
    `appManagement.configOptions.${conf.confParamShort}.${option}`,
    option
  );
}

export function translateSectionDescription(section: SectionConfigType, translate: TranslateResolver): string {
  const key = getSectionDescriptionKey(section);
  return key ? translateWithFallback(translate, key, section && section.description ? section.description : '') : (section && section.description ? section.description : '');
}
