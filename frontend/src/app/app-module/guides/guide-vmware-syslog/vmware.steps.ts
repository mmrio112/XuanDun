import {Step} from '../shared/step';

export const VMWARE_STEPS: Step[] = [
  {id: '1', name: 'appModule.guides.vmware.steps.loginVsphere'},
  {id: '2', name: 'appModule.guides.vmware.steps.selectHost'},
  {id: '3', name: 'appModule.guides.vmware.steps.openConfigurationTab'},
  {id: '4', name: 'appModule.guides.vmware.steps.openAdvancedSettings'},
  {id: '5', name: 'appModule.guides.vmware.steps.openSyslog'},
  {id: '6', name: 'appModule.guides.vmware.steps.configureParameters', content: { id: 'stepContent6'}},
  {id: '7', name: 'appModule.guides.vmware.steps.saveConfiguration'},
  {id: '8', name: 'appModule.guides.vmware.steps.loginEsxi'},
  {id: '9', name: 'appModule.guides.vmware.steps.configureLogging'},
  {id: '10', name: 'appModule.guides.vmware.steps.displayConfig',
    content: {
      id: 'stepContent10',
      commands: ['esxcli system syslog config get']
    }
   },
  {id: '11', name: 'appModule.guides.vmware.steps.setNewConfig',
    content: {
      id: 'stepContent11',
      commands: ['esxcli system syslog config set --loghost=\'tcp://your_utmstack_agent_ip:7002\'',
                 'esxcli system syslog config set --logdir=/scratch/log --loghost=your_utmstack_agent_ip:7002 --logdir-unique=true']
    }
  },
  {id: '12', name: 'appModule.guides.vmware.steps.reloadConfig',
    content: {
      id: 'stepContent12',
      commands: ['esxcli system syslog reload']
    }
  },
  {id: '13', name: 'appModule.guides.vmware.steps.configureFirewall',
    content: {
      id: 'stepContent13',
      commands: ['esxcli network firewall ruleset set --ruleset-id=syslog --enabled=true',
                 'esxcli network firewall refresh']
    }
  },
  {id: '14', name: 'appModule.guides.vmware.steps.testPort',
    content: {
      id: 'stepContent14',
      commands: ['nc -z your_utmstack_agent_ip 7002']
    }
  },
  {id: '15', name: 'appModule.guides.vmware.steps.enableCollector',
    content: {
      id: 'stepContent15'
    }
  },
  {id: '16', name: 'appModule.guides.vmware.steps.activateFeatures',
    content: {
      id: 'stepContent16'
    }
  },
];
