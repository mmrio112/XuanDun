import {Step} from '../shared/step';

export const FILEBEAT_STEPS: Step[] = [
  {id: '1', name: 'appModule.guides.filebeatGeneric.steps.enableModule',
    content: {
      id: 'stepContent1'
    }
  },
  {id: '2', name: `appModule.guides.filebeatGeneric.steps.configureModule`,
    content: {
      id: 'stepContent2'
    }
  },
  {id: '3', name: 'appModule.guides.filebeatGeneric.steps.activateFeatures',
    content: {
      id: 'stepContent3'
    }
  }
];
