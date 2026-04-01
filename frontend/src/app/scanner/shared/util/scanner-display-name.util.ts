export type ScannerDisplayNameType = 'scanner' | 'scanConfig' | 'portList' | 'aliveTest';

type InstantFn = (key: string) => string;

function translateOrFallback(key: string, fallback: string, instant: InstantFn): string {
  const translated = instant(key);
  return translated === key ? fallback : translated;
}

export function resolveScannerDisplayName(value: string, type: ScannerDisplayNameType, instant: InstantFn): string {
  const safeValue = value || '';

  switch (type) {
    case 'scanner':
      if (safeValue.toLowerCase().includes('openvas') || safeValue === 'System Discovery' || safeValue === 'UTMStack Scanner') {
        return translateOrFallback('scannerConfig.taskCreate.defaultScanner', safeValue, instant);
      }
      return safeValue;
    case 'scanConfig':
      if (safeValue === 'Full and fast') {
        return translateOrFallback('scannerConfig.taskCreate.defaultScanConfig', safeValue, instant);
      }
      return safeValue;
    case 'portList':
      if (safeValue === 'All IANA assigned TCP and UDP 2012-02-10'
        || safeValue.toLowerCase().includes('openvas')
        || safeValue === 'UTMStack Default') {
        return translateOrFallback('scannerConfig.targetList.defaultPortList', safeValue, instant);
      }
      return safeValue;
    case 'aliveTest':
      switch (safeValue) {
        case 'Scan Config Default':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.scanConfigDefault', safeValue, instant);
        case 'ICMP Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.icmpPing', safeValue, instant);
        case 'TCP-ACK Service Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.tcpAckServicePing', safeValue, instant);
        case 'TCP-SYN Service Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.tcpSynServicePing', safeValue, instant);
        case 'ARP Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.arpPing', safeValue, instant);
        case 'ICMP & TCP-ACK Service Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.icmpTcpAckServicePing', safeValue, instant);
        case 'ICMP & ARP Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.icmpArpPing', safeValue, instant);
        case 'TCP-ACK Service & ARP Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.tcpAckServiceArpPing', safeValue, instant);
        case 'ICMP, TCP-ACK Service & ARP Ping':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.icmpTcpAckServiceArpPing', safeValue, instant);
        case 'Consider Alive':
          return translateOrFallback('scannerConfig.targetCreate.aliveTests.considerAlive', safeValue, instant);
        default:
          return safeValue;
      }
    default:
      return safeValue;
  }
}
