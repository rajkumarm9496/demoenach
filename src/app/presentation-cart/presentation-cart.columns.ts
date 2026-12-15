import { TableColumnDef } from '../shared/components/table/table.types';

/** Column configuration for the Collection notification cart table. */
export const CART_COLUMNS: TableColumnDef[] = [
  { label: 'Customer Name', value: [{ ctrl: 'customer', label: '', type: 'text', isLabel: false }] },
  { label: 'Location', value: [{ ctrl: 'location', label: '', type: 'text', isLabel: false }] },
  { label: 'Umrn No', value: [{ ctrl: 'umrn', label: '', type: 'text', isLabel: false }] },
  { label: 'Account No', value: [{ ctrl: 'account', label: '', type: 'text', isLabel: false }] },
  { label: 'Due Date', value: [{ ctrl: 'due', label: '', type: 'text', isLabel: false }] },
  { label: 'Amount', value: [{ ctrl: 'amount', label: '', type: 'input', isLabel: false }] },
];
