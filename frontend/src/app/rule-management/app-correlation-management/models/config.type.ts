export type Routes = 'assets' | 'types' | 'patterns';

export const RouteValues: { [key in Routes]: Routes } = {
    assets: 'assets',
    types: 'types',
    patterns: 'patterns',
};

export enum Actions {
    CREATE_ASSET = 'ruleManagement.actions.createAsset',
    CREATE_TYPE = 'ruleManagement.actions.createType',
    CREATE_PATTERN = 'ruleManagement.actions.createPattern',
    CREATE_RULE = 'ruleManagement.actions.createRule',
    IMPORT_RULE = 'ruleManagement.actions.importRule',
}
