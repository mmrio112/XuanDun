import moment from 'moment-timezone';

export const DATE_SECTION_ID = 5;

export const DEFAULT_DATE_SETTING_TIMEZONE = 'UTC';
export const DEFAULT_DATE_SETTING_DATE = 'medium';

export const DATE_SETTING_TIMEZONE_SHORT = 'utmstack.time.zone';
export const DATE_SETTING_FORMAT_SHORT = 'utmstack.time.dateformat';

type TranslateResolver = (key: string) => string;

const TIMEZONE_REGION_LABEL_KEYS: { [key: string]: string } = {
  UTC: 'common.timezoneRegions.utc',
  Africa: 'common.timezoneRegions.africa',
  America: 'common.timezoneRegions.america',
  Antarctica: 'common.timezoneRegions.antarctica',
  Arctic: 'common.timezoneRegions.arctic',
  Asia: 'common.timezoneRegions.asia',
  Atlantic: 'common.timezoneRegions.atlantic',
  Australia: 'common.timezoneRegions.australia',
  Brazil: 'common.timezoneRegions.brazil',
  Canada: 'common.timezoneRegions.canada',
  Chile: 'common.timezoneRegions.chile',
  Europe: 'common.timezoneRegions.europe',
  Indian: 'common.timezoneRegions.indian',
  Mexico: 'common.timezoneRegions.mexico',
  Pacific: 'common.timezoneRegions.pacific',
  US: 'common.timezoneRegions.us',
  Etc: 'common.timezoneRegions.etc',
  Other: 'common.timezoneRegions.other',
};

const TIMEZONE_SEGMENT_LABEL_KEYS: { [key: string]: string } = {
  New_York: 'common.timezoneLocations.newYork',
  Los_Angeles: 'common.timezoneLocations.losAngeles',
  Chicago: 'common.timezoneLocations.chicago',
  Denver: 'common.timezoneLocations.denver',
  Halifax: 'common.timezoneLocations.halifax',
  Anchorage: 'common.timezoneLocations.anchorage',
  Honolulu: 'common.timezoneLocations.honolulu',
  London: 'common.timezoneLocations.london',
  Paris: 'common.timezoneLocations.paris',
  Berlin: 'common.timezoneLocations.berlin',
  Madrid: 'common.timezoneLocations.madrid',
  Rome: 'common.timezoneLocations.rome',
  Moscow: 'common.timezoneLocations.moscow',
  Istanbul: 'common.timezoneLocations.istanbul',
  Sydney: 'common.timezoneLocations.sydney',
  Melbourne: 'common.timezoneLocations.melbourne',
  Perth: 'common.timezoneLocations.perth',
  Auckland: 'common.timezoneLocations.auckland',
  Fiji: 'common.timezoneLocations.fiji',
  Shanghai: 'common.timezoneLocations.shanghai',
  Tokyo: 'common.timezoneLocations.tokyo',
  Seoul: 'common.timezoneLocations.seoul',
  Singapore: 'common.timezoneLocations.singapore',
  Hong_Kong: 'common.timezoneLocations.hongKong',
  Kolkata: 'common.timezoneLocations.kolkata',
  New_Delhi: 'common.timezoneLocations.newDelhi',
  Dubai: 'common.timezoneLocations.dubai',
  Jakarta: 'common.timezoneLocations.jakarta',
  Jerusalem: 'common.timezoneLocations.jerusalem',
  Argentina: 'common.timezoneLocations.argentina',
  Buenos_Aires: 'common.timezoneLocations.buenosAires',
  Sao_Paulo: 'common.timezoneLocations.saoPaulo',
};

export const TIMEZONES: Array<{ label: string; timezone: string; zone: string }> =
  moment.tz.names().map((tz) => {
    const parts = tz.split('/');
    const zone = parts[0] || 'Other';
    const label = tz.replace(/_/g, ' ');
    return {
      label,
      timezone: tz,
      zone
    };
  });

/*export const TIMEZONES: Array<{ label: string; timezone: string, zone: string }> = [
  {label: 'UTC', timezone: 'UTC', zone: 'UTC'},
  {label: 'Eastern Standard Time (New York)', timezone: 'America/New_York', zone: 'America'},
  {label: 'Pacific Standard Time (Los Angeles)', timezone: 'America/Los_Angeles', zone: 'America'},
  {label: 'Central Standard Time (Chicago)', timezone: 'America/Chicago', zone: 'America'},
  {label: 'Mountain Standard Time (Denver)', timezone: 'America/Denver', zone: 'America'},
  {label: 'Atlantic Standard Time (Halifax)', timezone: 'America/Halifax', zone: 'America'},
  {label: 'Alaska Standard Time (Anchorage)', timezone: 'America/Anchorage', zone: 'America'},
  {label: 'Hawaii-Aleutian Standard Time (Honolulu)', timezone: 'Pacific/Honolulu', zone: 'Pacific'},
  {label: 'London (GMT)', timezone: 'Europe/London', zone: 'Europe'},
  {label: 'Paris (CET)', timezone: 'Europe/Paris', zone: 'Europe'},
  {label: 'Berlin (CET)', timezone: 'Europe/Berlin', zone: 'Europe'},
  {label: 'Madrid (CET)', timezone: 'Europe/Madrid', zone: 'Europe'},
  {label: 'Rome (CET)', timezone: 'Europe/Rome', zone: 'Europe'},
  {label: 'Moscow (MSK)', timezone: 'Europe/Moscow', zone: 'Europe'},
  {label: 'Istanbul (TRT)', timezone: 'Europe/Istanbul', zone: 'Europe'},
  {label: 'Sydney (AEST)', timezone: 'Australia/Sydney', zone: 'Australia'},
  {label: 'Melbourne (AEST)', timezone: 'Australia/Melbourne', zone: 'Australia'},
  {label: 'Perth (AWST)', timezone: 'Australia/Perth', zone: 'Australia'},
  {label: 'New Zealand (NZST)', timezone: 'Pacific/Auckland', zone: 'Pacific'},
  {label: 'Fiji (FJT)', timezone: 'Pacific/Fiji', zone: 'Pacific'},
  {label: 'Beijing (CST)', timezone: 'Asia/Shanghai', zone: 'Asia'},
  {label: 'Tokyo (JST)', timezone: 'Asia/Tokyo', zone: 'Asia'},
  {label: 'Seoul (KST)', timezone: 'Asia/Seoul', zone: 'Asia'},
  {label: 'Singapore (SGT)', timezone: 'Asia/Singapore', zone: 'Asia'},
  {label: 'Hong Kong (HKT)', timezone: 'Asia/Hong_Kong', zone: 'Asia'},
  {label: 'New Delhi (IST)', timezone: 'Asia/Kolkata', zone: 'Asia'},
  {label: 'Dubai (GST)', timezone: 'Asia/Dubai', zone: 'Asia'},
  {label: 'Jakarta (WIB)', timezone: 'Asia/Jakarta', zone: 'Asia'},
  {label: 'Jerusalem (IST)', timezone: 'Asia/Jerusalem', zone: 'Asia'},
  {label: 'Buenos Aires (ART)', timezone: 'America/Argentina/Buenos_Aires', zone: 'America'},
  {label: 'São Paulo (BRT)', timezone: 'America/Sao_Paulo', zone: 'America'},
];*/

export const DATE_FORMATS: Array<{ label: string; format: string; equivalentTo: string }> = [
  {label: 'common.dateFormats.short', format: 'short', equivalentTo: 'M/d/yy, h:mm a'},
  {label: 'common.dateFormats.medium', format: 'medium', equivalentTo: 'MMM d, y, h:mm:ss a'},
  {label: 'common.dateFormats.long', format: 'long', equivalentTo: 'MMMM d, y, h:mm:ss a z'},
  {label: 'common.dateFormats.full', format: 'full', equivalentTo: 'EEEE, MMMM d, y, h:mm:ss a zzzz'},
  {label: 'common.dateFormats.shortDate', format: 'shortDate', equivalentTo: 'M/d/yy'},
  {label: 'common.dateFormats.mediumDate', format: 'mediumDate', equivalentTo: 'MMM d, y'},
  {label: 'common.dateFormats.longDate', format: 'longDate', equivalentTo: 'MMMM d, y'},
  {label: 'common.dateFormats.fullDate', format: 'fullDate', equivalentTo: 'EEEE, MMMM d, y'},
  {label: 'common.dateFormats.shortTime', format: 'shortTime', equivalentTo: 'h:mm a'},
  {label: 'common.dateFormats.mediumTime', format: 'mediumTime', equivalentTo: 'h:mm:ss a'},
  {label: 'common.dateFormats.longTime', format: 'longTime', equivalentTo: 'h:mm:ss a z'},
  {label: 'common.dateFormats.fullTime', format: 'fullTime', equivalentTo: 'h:mm:ss a zzzz'},
  // Custom formats
  {label: 'common.dateFormats.yearMonthDay', format: 'yyyy-MM-dd', equivalentTo: '2021-01-31'},
  {label: 'common.dateFormats.monthDayYear', format: 'MM/dd/yyyy', equivalentTo: '01/31/2021'},
  {label: 'common.dateFormats.dayMonthYear', format: 'dd-MM-yyyy', equivalentTo: '31-01-2021'},
  {label: 'common.dateFormats.hourMinuteAmPm', format: 'hh:mm a', equivalentTo: '05:30 PM'},
  {label: 'common.dateFormats.hourMinuteSecond', format: 'HH:mm:ss', equivalentTo: '17:30:00'},
];

export function prettifyTimezoneSegment(value: string): string {
  return value ? value.replace(/_/g, ' ') : '';
}

export function extractTimezoneRegion(timezone: string): string {
  if (!timezone) {
    return 'Other';
  }

  return timezone.split('/')[0] || 'Other';
}

function translateWithFallback(translate: TranslateResolver, key: string | null, fallback: string): string {
  if (!key) {
    return fallback;
  }

  const translated = translate(key);
  return translated && translated !== key ? translated : fallback;
}

export function formatTimezoneRegionLabel(region: string, translate: TranslateResolver): string {
  const normalizedRegion = region || 'Other';
  return translateWithFallback(
    translate,
    TIMEZONE_REGION_LABEL_KEYS[normalizedRegion] || null,
    prettifyTimezoneSegment(normalizedRegion)
  );
}

function formatTimezoneSegmentLabel(segment: string, translate: TranslateResolver): string {
  return translateWithFallback(
    translate,
    TIMEZONE_SEGMENT_LABEL_KEYS[segment] || null,
    prettifyTimezoneSegment(segment)
  );
}

export function formatTimezoneGroupLabel(timezone: string, translate: TranslateResolver): string {
  return formatTimezoneRegionLabel(extractTimezoneRegion(timezone), translate);
}

export function formatTimezoneDisplayLabel(timezone: string, translate: TranslateResolver): string {
  if (!timezone) {
    return '';
  }

  if (timezone === 'UTC') {
    return translateWithFallback(translate, 'common.timezones.utcDisplay', 'UTC');
  }

  return timezone
    .split('/')
    .map((part, index) => index === 0 ? formatTimezoneRegionLabel(part, translate) : formatTimezoneSegmentLabel(part, translate))
    .join(' / ');
}

export function getDateInfo(
  searchValue: string
): { label: string; format: string; equivalentTo: string } | null {
  const formatObj = DATE_FORMATS.find(
    (format) => format.format === searchValue
  );

  return formatObj ? formatObj : null;
}

