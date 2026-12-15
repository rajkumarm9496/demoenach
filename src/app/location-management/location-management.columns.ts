import { TableColumnDef } from '../shared/components/table/table.types';

/** Column configuration for the Locations table — <app-table> renders purely from this. */
export const LOCATION_COLUMNS: TableColumnDef[] = [
  { label: 'Location Code', value: [{ ctrl: 'code', label: '', type: 'text', isLabel: false }] },
  { label: 'Location Name', value: [{ ctrl: 'name', label: '', type: 'text', isLabel: false }] },
];
