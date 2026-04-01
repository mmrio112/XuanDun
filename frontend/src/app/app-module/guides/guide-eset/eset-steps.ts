import {COLLECTOR_MESSAGE, Step} from '../shared/step';

export const ESET_STEPS: Step[] = [
  {id: '1', name: 'appModule.guides.eset.steps.openMore',
    content: {
      id: 'stepContent1',
      images: [{
        alt: 'appModule.guides.eset.images.mainPage',
        src: '../../../../assets/img/guides/eset/main_page.png',
      }]
    }
  },
  {id: '2', name: 'appModule.guides.eset.steps.openServerConfiguration',
    content: {
      id: 'stepContent2',
      images: [{
        alt: 'appModule.guides.eset.images.moreSettings',
        src: '../../../../assets/img/guides/eset/more_settings.png',
      }]
    }
  },
  {id: '3', name: 'appModule.guides.eset.steps.openAdvancedSettings',
    content: {
      id: 'stepContent3',
      images: [{
        alt: 'appModule.guides.eset.images.serverConfig',
        src: '../../../../assets/img/guides/eset/server_config.png',
      }]
    }
  },
  {id: '4', name: 'appModule.guides.eset.steps.configureSyslog',
    content: {
      id: 'stepContent4'
    }
  },
  {id: '5', name: COLLECTOR_MESSAGE,
    content: {
      id: 'stepContent5'
    }
  },
  {id: '6', name: 'appModule.guides.eset.steps.activateFeatures',
    content: {
      id: 'stepContent6'
    }
  },
];
