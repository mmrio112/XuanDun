export const ACTIVE_DIRECTORY_EVENT: { eventId: number, messageKey: string, type: string }[] = [
  {eventId: 4741, messageKey: 'activeDirectory.events.4741', type: 'COMPUTER'},
  {eventId: 4742, messageKey: 'activeDirectory.events.4742', type: 'COMPUTER'},
  {eventId: 4743, messageKey: 'activeDirectory.events.4743', type: 'COMPUTER'},
  {eventId: 4627, messageKey: 'activeDirectory.events.4627', type: 'GROUP'},
  {eventId: 4727, messageKey: 'activeDirectory.events.4727', type: 'GROUP'},
  {eventId: 4728, messageKey: 'activeDirectory.events.4728', type: 'GROUP'},
  {eventId: 4729, messageKey: 'activeDirectory.events.4729', type: 'GROUP'},
  {eventId: 4730, messageKey: 'activeDirectory.events.4730', type: 'GROUP'},
  {eventId: 4731, messageKey: 'activeDirectory.events.4731', type: 'GROUP'},
  {eventId: 4732, messageKey: 'activeDirectory.events.4732', type: 'GROUP'},
  {eventId: 4733, messageKey: 'activeDirectory.events.4733', type: 'GROUP'},
  {eventId: 4734, messageKey: 'activeDirectory.events.4734', type: 'GROUP'},
  {eventId: 4735, messageKey: 'activeDirectory.events.4735', type: 'GROUP'},
  {eventId: 4737, messageKey: 'activeDirectory.events.4737', type: 'GROUP'},
  {eventId: 4754, messageKey: 'activeDirectory.events.4754', type: 'GROUP'},
  {eventId: 4755, messageKey: 'activeDirectory.events.4755', type: 'GROUP'},
  {eventId: 4756, messageKey: 'activeDirectory.events.4756', type: 'GROUP'},
  {eventId: 4757, messageKey: 'activeDirectory.events.4757', type: 'GROUP'},
  {eventId: 4758, messageKey: 'activeDirectory.events.4758', type: 'GROUP'},
  {eventId: 4764, messageKey: 'activeDirectory.events.4764', type: 'GROUP'},
  {eventId: 4660, messageKey: 'activeDirectory.events.4660', type: 'OBJECT'},
  {eventId: 4662, messageKey: 'activeDirectory.events.4662', type: 'OBJECT'},
  {eventId: 4670, messageKey: 'activeDirectory.events.4670', type: 'OBJECT'},
  {eventId: 4719, messageKey: 'activeDirectory.events.4719', type: 'OBJECT'},
  {eventId: 4739, messageKey: 'activeDirectory.events.4739', type: 'OBJECT'},
  {
    eventId: 4611,
    messageKey: 'activeDirectory.events.4611',
    type: 'USER'
  },
  {eventId: 4624, messageKey: 'activeDirectory.events.4624', type: 'USER'},
  {eventId: 4625, messageKey: 'activeDirectory.events.4625', type: 'USER'},
  {eventId: 4626, messageKey: 'activeDirectory.events.4626', type: 'USER'},
  {eventId: 4634, messageKey: 'activeDirectory.events.4634', type: 'USER'},
  {eventId: 4647, messageKey: 'activeDirectory.events.4647', type: 'USER'},
  {eventId: 4648, messageKey: 'activeDirectory.events.4648', type: 'USER'},
  {eventId: 4672, messageKey: 'activeDirectory.events.4672', type: 'USER'},
  {eventId: 4704, messageKey: 'activeDirectory.events.4704', type: 'USER'},
  {eventId: 4705, messageKey: 'activeDirectory.events.4705', type: 'USER'},
  {eventId: 4717, messageKey: 'activeDirectory.events.4717', type: 'USER'},
  {eventId: 4718, messageKey: 'activeDirectory.events.4718', type: 'USER'},
  {eventId: 4720, messageKey: 'activeDirectory.events.4720', type: 'USER'},
  {eventId: 4722, messageKey: 'activeDirectory.events.4722', type: 'USER'},
  {eventId: 4723, messageKey: 'activeDirectory.events.4723', type: 'USER'},
  {eventId: 4724, messageKey: 'activeDirectory.events.4724', type: 'USER'},
  {eventId: 4725, messageKey: 'activeDirectory.events.4725', type: 'USER'},
  {eventId: 4726, messageKey: 'activeDirectory.events.4726', type: 'USER'},
  {eventId: 4738, messageKey: 'activeDirectory.events.4738', type: 'USER'},
  {eventId: 4740, messageKey: 'activeDirectory.events.4740', type: 'USER'},
  {eventId: 4767, messageKey: 'activeDirectory.events.4767', type: 'USER'},
  {eventId: 4781, messageKey: 'activeDirectory.events.4781', type: 'USER'},
  {eventId: 4782, messageKey: 'activeDirectory.events.4782', type: 'USER'}
];


export function searchEventType(eventId: number): { eventId: number, messageKey: string, type: string } | undefined {
  return ACTIVE_DIRECTORY_EVENT.find(value => {
    return value.eventId === eventId;
  });
}

// 4741, 4742, 4743, 4627, 4727, 4728, 4729, 4730, 4731, 4732,
// 4733, 4734, 4735, 4737, 4754, 4755, 4756, 4757, 4758, 4764,
// 4660, 4670, 4719, 4739, 4626, 4704, 4705, 4717, 4718, 4720,
// 4722, 4723, 4724, 4725, 4726, 4738, 4740, 4767, 4781, 4782
