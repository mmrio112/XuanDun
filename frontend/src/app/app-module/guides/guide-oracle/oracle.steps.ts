import {Step} from '../shared/step';

export const OracleSteps: Step[] = [
  {id: '1', name: 'appModule.guides.oracle.steps.createConfigFile',
    content: {
      id: 'stepContent1',
      commands: ['sudo touch /etc/rsyslog.d/oracle-utmstack.conf']
    }
   },
  {id: '2', name: 'appModule.guides.oracle.steps.editConfigFile',
    content: {
      id: 'stepContent2',
      commands: ['input(type="imfile"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;File="BASEDIR/admin/*/adump/*.aud"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Tag="oracle-audit"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Severity="info"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Facility="local5")<br><br>\n' +
      '\n' +
      'input(type="imfile"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;File="BASEDIR/diag/tnslsnr/*/listener/trace/listener.log"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Tag="oracle-listener"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Severity="info"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Facility="local5")<br><br>\n' +
      '\n' +
      'input(type="imfile"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;File="BASEDIR/diag/rdbms/*/*/trace/alert_*.log"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Tag="oracle-alerts"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Severity="info"<br>\n' +
      '&nbsp;&nbsp;&nbsp;&nbsp;Facility="local5")<br><br>\n' +
      '\n' +
      'local5.* @DESTINATION:7014\n']
    }
  },
  {id: '3', name: 'appModule.guides.oracle.steps.replaceBasedir'},
  {id: '4', name: 'appModule.guides.oracle.steps.replaceDestination',
    content: {
      id: 'stepContent4',
      commands: ['local5.* @@DESTINATION:7014']
    }
  },
  {id: '5', name: 'appModule.guides.oracle.steps.restartRsyslog',
    content: {
      id: 'stepContent5',
      commands: ['sudo systemctl restart rsyslog']
    }
  },
  {id: '6', name: 'appModule.guides.oracle.steps.validateConfig',
    content: {
      id: 'stepContent5',
      commands: ['logger -p local5.info "测试 Oracle 审计日志消息"<br>\n' +
      'logger -p local5.info "测试 Oracle 监听器日志消息"<br>\n' +
      'logger -p local5.info "测试 Oracle 告警日志消息"\n']
    }
  },
  {id: '7', name: 'appModule.guides.oracle.steps.verifyMessages'}
];
