import {Step} from '../shared/step';

export const SOPHOS_STEPS: Step[] = [
  {id: '1', name: 'appModule.guides.sophos.steps.step1',
    content: {
      id: 'stepContent1',
      images: [{
        alt: 'appModule.guides.sophos.images.apiCredentials',
        src: '../../../../assets/img/guides/sophos/sophos-step-1.png',
      }]
    }
  },
  {id: '2', name: 'appModule.guides.sophos.steps.step2',
    content: {
      id: 'stepContent2',
      images: [{
        alt: 'appModule.guides.sophos.images.newCredentials',
        src: '../../../../assets/img/guides/sophos/sophos-step-2.png',
      }]
    }
  },
  {id: '3', name: 'appModule.guides.sophos.steps.step3',
    content: {
      id: 'stepContent3',
      images: [{
        alt: 'appModule.guides.sophos.images.clientSecrets',
        src: '../../../../assets/img/guides/sophos/sophos-step-3.png',
      }]
    }
  },
  {id: '4', name: 'appModule.guides.sophos.steps.step4',
    content: {
      id: 'stepContent4'
    }
  },
  {id: '5', name: 'appModule.guides.sophos.steps.step5',
    content: {
      id: 'stepContent5'
    }
  }
];
