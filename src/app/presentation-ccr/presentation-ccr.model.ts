export type CcrStatus = 'pending' | 'approved' | 'rejected';

/** A customer's request to collect a smaller amount on a different date than the original mandate. */
export interface CcrRecord {
  notifId: string;
  customer: string;
  appId: string;
  origDue: string;
  origAmount: string;
  reqDate: string;
  reqAmount: string;
  reason: string;
  status: CcrStatus;
}

export const CCR_RECORDS: CcrRecord[] = [
  { notifId: 'ccr-1', customer: 'Ramadass A', appId: '4354543534', origDue: '02 Sep 2026', origAmount: '₹1,000', reqDate: '2026-09-05', reqAmount: '₹450', reason: 'Salary delayed this month', status: 'pending' },
  { notifId: 'ccr-2', customer: 'Kavitha S', appId: '4354543611', origDue: '03 Sep 2026', origAmount: '₹2,500', reqDate: '2026-09-06', reqAmount: '₹1,200', reason: 'Partial payment requested', status: 'pending' },
];

export function ccrStatusLabel(status: CcrStatus): string {
  if (status === 'approved') return 'Approved';
  if (status === 'rejected') return 'Rejected';
  return 'Pending';
}
