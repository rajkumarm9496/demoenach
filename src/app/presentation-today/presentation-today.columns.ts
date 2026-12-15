import { TableColumnDef } from '../shared/components/table/table.types';
import { TodayRecord } from './presentation-today.model';

/** Column configuration for the Today collection table. */
export const TODAY_COLUMNS: TableColumnDef[] = [
  { label: 'Customer name', value: [{ ctrl: 'customer', label: '', type: 'text', isLabel: false }] },
  { label: 'Location', value: [{ ctrl: 'location', label: '', type: 'text', isLabel: false }] },
  { label: 'Application ID', value: [{ ctrl: 'appId', label: '', type: 'text', isLabel: false }] },
  { label: 'UMRN no', value: [{ ctrl: 'umrn', label: '', type: 'text', isLabel: false }] },
  { label: 'Due date', value: [{ ctrl: 'due', label: '', type: 'text', isLabel: false }] },
  { label: "Today's due", value: [{ ctrl: 'today', label: '', type: 'text', isLabel: false }] },
  {
    label: 'Status',
    value: [{ ctrl: 'status', label: '', type: 'status', isLabel: false, display: (row: TodayRecord) => (row.status === 'due' ? 'Due' : 'Collected') }],
  },
  {
    label: 'Reminder status',
    value: [{ ctrl: 'reminder', label: '', type: 'status', isLabel: false, display: (row: TodayRecord) => (row.reminder === 'sent' ? 'Sent' : 'Missed') }],
  },
];
