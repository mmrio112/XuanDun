import {ElasticOperatorsEnum} from '../enums/elastic-operators.enum';
import {OperatorsType} from '../types/filter/operators.type';

export const FILTER_OPERATORS: OperatorsType[] = [
  {name: 'common.isLabel', operator: ElasticOperatorsEnum.IS, inverse: ElasticOperatorsEnum.IS_NOT},
  {name: 'common.isNotLabel', operator: ElasticOperatorsEnum.IS_NOT, inverse: ElasticOperatorsEnum.IS},
  {name: 'common.isOneOf', operator: ElasticOperatorsEnum.IS_ONE_OF, inverse: ElasticOperatorsEnum.IS_NOT_ONE_OF},
  {name: 'common.isNotOneOf', operator: ElasticOperatorsEnum.IS_NOT_ONE_OF, inverse: ElasticOperatorsEnum.IS_ONE_OF},
  {name: 'common.exists', operator: ElasticOperatorsEnum.EXIST, inverse: ElasticOperatorsEnum.DOES_NOT_EXIST},
  {name: 'common.doesNotExist', operator: ElasticOperatorsEnum.DOES_NOT_EXIST, inverse: ElasticOperatorsEnum.EXIST},
  {name: 'common.isBetween', operator: ElasticOperatorsEnum.IS_BETWEEN, inverse: ElasticOperatorsEnum.IS_NOT_BETWEEN},
  {name: 'common.isNotBetween', operator: ElasticOperatorsEnum.IS_NOT_BETWEEN, inverse: ElasticOperatorsEnum.IS_BETWEEN},
  {name: 'common.contains', operator: ElasticOperatorsEnum.CONTAIN, inverse: ElasticOperatorsEnum.DOES_NOT_CONTAIN},
  {name: 'common.doesNotContain', operator: ElasticOperatorsEnum.DOES_NOT_CONTAIN, inverse: ElasticOperatorsEnum.CONTAIN},
  {name: 'common.containsOneOf', operator: ElasticOperatorsEnum.CONTAIN_ONE_OF, inverse: ElasticOperatorsEnum.DOES_NOT_CONTAIN_ONE_OF},
  {name: 'common.doesNotContainOneOf', operator: ElasticOperatorsEnum.DOES_NOT_CONTAIN_ONE_OF, inverse: ElasticOperatorsEnum.CONTAIN_ONE_OF},
  {name: 'common.startsWith', operator: ElasticOperatorsEnum.START_WITH, inverse: ElasticOperatorsEnum.NOT_START_WITH},
  {name: 'common.doesNotStartWith', operator: ElasticOperatorsEnum.NOT_START_WITH, inverse: ElasticOperatorsEnum.START_WITH},
  {name: 'common.endsWith', operator: ElasticOperatorsEnum.ENDS_WITH, inverse: ElasticOperatorsEnum.NOT_ENDS_WITH},
  {name: 'common.doesNotEndWith', operator: ElasticOperatorsEnum.NOT_ENDS_WITH, inverse: ElasticOperatorsEnum.ENDS_WITH},
  // {name: 'fields contain', operator: ElasticOperatorsEnum.IS_IN_FIELD, inverse: ElasticOperatorsEnum.IS_NOT_FIELD},
  // {name: 'fields does not contain', operator: ElasticOperatorsEnum.IS_NOT_FIELD, inverse: ElasticOperatorsEnum.IS_IN_FIELD}
];
