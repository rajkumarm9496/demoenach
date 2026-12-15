import { TableColumnDef } from '../shared/components/table/table.types';

/** Column configuration for the Presented report table. */
export const REPORT_COLUMNS: TableColumnDef[] = [
  { label: 'Customer name', value: [{ ctrl: 'customer', label: '', type: 'text', isLabel: false }] },
  { label: 'Transaction code', value: [{ ctrl: 'txn', label: '', type: 'text', isLabel: false }] },
  { label: 'Amount', value: [{ ctrl: 'amount', label: '', type: 'text', isLabel: false }] },
  {
    label: 'Status',
    value: [{ ctrl: 'status', label: '', type: 'status', isLabel: false, display: (row: any) => STATUS_LABELS[row.status] ?? row.status }],
  },
  { label: 'Account number', value: [{ ctrl: 'account', label: '', type: 'text', isLabel: false }] },
  { label: 'IFSC', value: [{ ctrl: 'ifsc', label: '', type: 'text', isLabel: false }] },
  { label: 'Created date', value: [{ ctrl: 'created', label: '', type: 'text', isLabel: false }] },
];

const STATUS_LABELS: Record<string, string> = {
  success: 'Success',
  pending: 'Pending',
  failed: 'Failed',
};
