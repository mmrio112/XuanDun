import {COLLECTOR_MESSAGE, Step} from '../shared/step';

export const KASP_STEPS: Step[] = [
  {id: '1', name: 'appModule.guides.kaspersky.steps.openConsoleSettings',
    content: {
      id: 'stepContent1',
      images: [{
        alt: 'appModule.guides.kaspersky.images.consoleSettings',
        src: '../../../../assets/img/guides/kaspersky/main_page.png',
      }]
    }
  },
  {id: '2', name: 'appModule.guides.kaspersky.steps.openIntegrationSection',
    content: {
      id: 'stepContent2',
      images: [{
        alt: 'appModule.guides.kaspersky.images.integrationSection',
        src: '../../../../assets/img/guides/kaspersky/integration.png',
      }]
    }
  },
  {id: '3', name: 'appModule.guides.kaspersky.steps.configureCef',
    content: {
      id: 'stepContent3'
    }
  },
  {id: '4', name: COLLECTOR_MESSAGE,
    content: {
      id: 'stepContent4'
    }
  },
  {id: '5', name: 'appModule.guides.kaspersky.steps.activateFeatures',
    content: {
      id: 'stepContent5'
    }
  },
];
