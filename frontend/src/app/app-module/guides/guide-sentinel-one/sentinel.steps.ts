import {COLLECTOR_MESSAGE, Step} from '../shared/step';

export const SENTINELSTEPS: Step[] = [
  {id: '1', name: 'appModule.guides.sentinelOne.steps.openSettings',
    content: {
      id: 'stepContent1'
    }
   },
  {id: '2', name: 'appModule.guides.sentinelOne.steps.configureSyslog',
    content: {
      id: 'stepContent2'
    }
   },
  {id: '3', name: COLLECTOR_MESSAGE,
    content: {
      id: 'stepContent3'
    }
  },
  {id: '4', name: 'appModule.guides.sentinelOne.steps.checkConnection'},
  {id: '5', name: 'appModule.guides.sentinelOne.steps.activateFeatures',
    content: {
      id: 'stepContent5'
    }
  },
];
