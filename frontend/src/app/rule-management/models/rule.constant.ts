import {ElasticDataTypesEnum} from '../../shared/enums/elastic-data-types.enum';
import {UtmFieldType} from '../../shared/types/table/utm-field.type';

export const RULE_NAME_FIELD = 'name';
export const RULE_DATA_TYPES = 'dataTypes';
export const RULE_CATEGORY = 'category';
export const RULE_TECHNIQUE = 'technique';
export const RULE_CONFIDENTIALITY = 'confidentiality';
export const RULE_INTEGRITY = 'integrity';
export const RULE_AVAILABILITY = 'availability';
export const RULE_ADVERSARY = 'adversary';
export const RULE_STATUS = 'active';

// FILTERS FIELDS

export const RULE_FILTER_NAME_FIELD = 'name';
export const RULE_FILTER_DATA_TYPES = 'RULE_DATA_TYPES';
export const RULE_FILTER_CATEGORY = 'RULE_CATEGORY';
export const RULE_FILTER_TECHNIQUE = 'RULE_TECHNIQUE';
export const RULE_FILTER_ADVERSARY = 'RULE_ADVERSARY';
export const RULE_FILTER_STATUS = 'RULE_STATUS';
export const RULE_FILTER_REFERENCES = 'references';


export const RULE_FIELDS: UtmFieldType[] = [
    {
        label: 'ruleManagement.fields.ruleName',
        field: RULE_NAME_FIELD,
        type: ElasticDataTypesEnum.STRING,
        visible: true,
        filter: false,
        width: '30%',
        sortField: 'ruleName',
    },
    {
        label: 'ruleManagement.fields.types',
        field: RULE_DATA_TYPES,
        type: ElasticDataTypesEnum.OBJECT,
        visible: true,
        filter: true,
        filterField: RULE_FILTER_DATA_TYPES,
        width: '10%'
    },
    {
        label: 'ruleManagement.fields.category',
        field: RULE_CATEGORY,
        type: ElasticDataTypesEnum.OBJECT,
        visible: true,
        filter: true,
        filterField: RULE_FILTER_CATEGORY,
        width: '15%',
        sortField: 'ruleCategory',
    },
    {
        label: 'ruleManagement.fields.technique',
        field: RULE_TECHNIQUE,
        type: ElasticDataTypesEnum.STRING,
        visible: true,
        filter: true,
        filterField: RULE_FILTER_TECHNIQUE,
        width: '30%',
        sortField: 'ruleTechnique'
    },
    {
      label: 'ruleManagement.fields.adversary',
      field: RULE_ADVERSARY,
      type: ElasticDataTypesEnum.STRING,
      visible: true,
      filter: true,
      filterField: RULE_FILTER_ADVERSARY,
      width: '10%',
      sortField: 'ruleAdversary'
    },
    {
        label: 'ruleManagement.fields.confidentiality',
        field: RULE_CONFIDENTIALITY,
        type: ElasticDataTypesEnum.STRING,
        visible: true,
        filter: false,
        width: '5%',
        sortField: 'ruleConfidentiality'
    },
    {
      label: 'ruleManagement.fields.integrity',
      field: RULE_INTEGRITY,
      type: ElasticDataTypesEnum.STRING,
      visible: true,
      filter: false,
      width: '5%',
      sortField: 'ruleIntegrity'
    },
    {
      label: 'ruleManagement.fields.availability',
      field: RULE_AVAILABILITY,
      type: ElasticDataTypesEnum.STRING,
      visible: true,
      filter: false,
      width: '5%',
      sortField: 'ruleAvailability'
    },
];

export const RULE_FILTERS_FIELDS = [
    {
        label: 'ruleManagement.fields.status',
    field: RULE_STATUS,
    type: ElasticDataTypesEnum.BOOLEAN,
    visible: true,
    filter: true,
    width: '5%',
    sortField: 'ruleActive',
    filterField: RULE_FILTER_STATUS,
    formatValue: (value: boolean) => value ? 'common.active' : 'common.inactive'
  },
  ... RULE_FIELDS.filter(f => f.filter)
]

export interface RuleFilterType {
    ruleName?: string;
    ruleConfidentiality?: number[];
    ruleIntegrity?: number[];
    ruleAvailability?: number[];
    ruleCategory?: string[];
    ruleTechnique?: string[];
    ruleInitDate?: Date;
    ruleEndDate?: Date;
    ruleActive?: boolean[];
    systemOwner?: boolean[];
    dataTypes?: number[];
    page: number;
    size: number;
    sort: string;
}

const VARIABLE_DATA_TYPE_LABEL = 'ruleManagement.variableDataTypes';

export const VariableDataType = [
  { label: `${VARIABLE_DATA_TYPE_LABEL}.string`, value: 'string' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.integer`, value: 'int' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.double`, value: 'double' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.boolean`, value: 'bool' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.bytes`, value: 'bytes' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.unsignedInteger`, value: 'uint' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.timestamp`, value: 'timestamp' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.duration`, value: 'duration' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.type`, value: 'type' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.null`, value: 'null' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.any`, value: 'any' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfString`, value: '[]string' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfInteger`, value: '[]int' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfDouble`, value: '[]double' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfBoolean`, value: '[]bool' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfBytes`, value: '[]bytes' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfUnsignedInteger`, value: '[]uint' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfTimestamp`, value: '[]timestamp' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfDuration`, value: '[]duration' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfType`, value: '[]type' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfNull`, value: '[]null' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.arrayOfAny`, value: '[]any' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringString`, value: 'map[string]string' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringInteger`, value: 'map[string]int' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringDouble`, value: 'map[string]double' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringBoolean`, value: 'map[string]bool' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringBytes`, value: 'map[string]bytes' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringUnsignedInteger`, value: 'map[string]uint' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringTimestamp`, value: 'map[string]timestamp' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringDuration`, value: 'map[string]duration' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringType`, value: 'map[string]type' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringNull`, value: 'map[string]null' },
  { label: `${VARIABLE_DATA_TYPE_LABEL}.mapStringAny`, value: 'map[string]any' }
];

