import {COLLECTOR_MESSAGE, Step} from '../shared/step';

export const SYSLOGSTEPS: Step[] = [
  {id: '1', name: 'appModule.guides.syslog.steps.configureDevice',
    content: {
      id: 'stepContent1'
    }
   },
  {id: '2', name: COLLECTOR_MESSAGE,
    content: {
      id: 'stepContent2'
    }
  },
  {id: '3', name: 'appModule.guides.syslog.steps.activateFeatures',
    content: {
      id: 'stepContent3'
    }
  }
];
