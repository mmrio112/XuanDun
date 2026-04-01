import {ElasticDataTypesEnum} from '../../../../shared/enums/elastic-data-types.enum';
import {UtmFieldType} from '../../../../shared/types/table/utm-field.type';
import {AssetFieldFilterEnum} from '../../../shared/enums/asset-field-filter.enum';


export const ASSETS_GROUP_FIELDS_FILTERS: UtmFieldType[] = [
  {
    label: 'asset.view.table.source',
    field: AssetFieldFilterEnum.IP,
    type: ElasticDataTypesEnum.STRING,
    visible: true
  },
  {
    label: 'common.type',
    field: AssetFieldFilterEnum.TYPE,
    type: ElasticDataTypesEnum.STRING,
    visible: true
  },
  {
    label: 'asset.view.table.dataSource',
    field: AssetFieldFilterEnum.OS,
    type: ElasticDataTypesEnum.STRING,
    visible: true
  },
];

