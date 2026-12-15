import { TableColumnDef } from '../shared/components/table/table.types';

/** Column configuration for the Registered Users table. */
export const REGISTERED_USER_COLUMNS: TableColumnDef[] = [
  { label: 'User Name', value: [{ ctrl: 'name', label: '', type: 'text', isLabel: false }] },
  { label: 'Email', value: [{ ctrl: 'email', label: '', type: 'text', isLabel: false }] },
  { label: 'Mobile', value: [{ ctrl: 'mobile', label: '', type: 'text', isLabel: false }] },
  { label: 'Role', value: [{ ctrl: 'role', label: '', type: 'chip', isLabel: false }] },
  {
    label: 'Modules',
    value: [{ ctrl: 'modules', label: '', type: 'text', isLabel: false, display: (row: any) => (row.modules as string[]).join(', ') }],
  },
];
