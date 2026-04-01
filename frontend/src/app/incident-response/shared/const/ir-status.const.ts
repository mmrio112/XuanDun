import {IncidentResponseStatusEnum} from '../../../shared/enums/incident-response/incident-response-status.enum';

export const IR_STATUS: { label: string, status: IncidentResponseStatusEnum }[] =
  [
    {label: 'incidentResponse.status.pending', status: IncidentResponseStatusEnum.PENDING},
    {label: 'incidentResponse.status.running', status: IncidentResponseStatusEnum.RUNNING},
    {label: 'incidentResponse.status.executed', status: IncidentResponseStatusEnum.EXECUTED},
    {label: 'incidentResponse.status.error', status: IncidentResponseStatusEnum.ERROR}
  ];
