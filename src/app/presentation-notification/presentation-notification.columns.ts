import { TableColumnDef } from '../shared/components/table/table.types';

/** Column configuration for the Collection notification table. */
export const NOTIFICATION_COLUMNS: TableColumnDef[] = [
  { label: 'Customer name', value: [{ ctrl: 'customer', label: '', type: 'text', isLabel: false }] },
  { label: 'Location', value: [{ ctrl: 'location', label: '', type: 'text', isLabel: false }] },
  { label: 'Application ID', value: [{ ctrl: 'appId', label: '', type: 'text', isLabel: false }] },
  { label: 'UMRN', value: [{ ctrl: 'umrn', label: '', type: 'text', isLabel: false }] },
  { label: 'Due date', value: [{ ctrl: 'due', label: '', type: 'text', isLabel: false }] },
  { label: 'Amount', value: [{ ctrl: 'amount', label: '', type: 'text', isLabel: false }] },
  { label: 'Mandate status', value: [{ ctrl: 'statusLabel', label: '', type: 'status', isLabel: false }] },
];
