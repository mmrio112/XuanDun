import {localizedText} from '../../../../../../util/locale.util';

export class ToolboxFeatureRestore {
  show?: boolean;
  title?: string;

  constructor(show?: boolean, title?: string) {
    this.show = show;
    this.title = title ? title : localizedText('Restore', '恢复');
  }
}
