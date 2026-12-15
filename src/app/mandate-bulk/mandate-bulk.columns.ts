import { TableColumnDef } from '../shared/components/table/table.types';
import { BulkRow } from './mandate-bulk.model';

/**
 * Column configuration for the Bulk E-Mandate table — the reusable
 * <app-table> renders purely from this list plus the row data; nothing
 * about the table's markup lives in the component itself.
 */
export const MANDATE_BULK_COLUMNS: TableColumnDef[] = [
  {
    label: 'Customer & Account',
    value: [
      { ctrl: 'name', label: '', type: 'text', isLabel: false },
      { ctrl: 'accNo', label: 'A/C', type: 'text', isLabel: true },
      { ctrl: 'custIfsc', label: 'IFSC', type: 'text', isLabel: true },
      { ctrl: 'mobile', label: 'Mobile', type: 'text', isLabel: true },
      { ctrl: 'accType', label: 'Type', type: 'text', isLabel: true },
    ],
  },
  {
    label: 'Bank & Creditor Details',
    value: [
      { ctrl: 'bank', label: 'Bank', type: 'text', isLabel: true },
      { ctrl: 'credName', label: 'Creditor', type: 'text', isLabel: true },
      { ctrl: 'credIfsc', label: 'Cred. IFSC', type: 'text', isLabel: true },
      { ctrl: 'credAcc', label: 'Cred. A/C', type: 'text', isLabel: true },
    ],
  },
  {
    label: 'Amount & Debit',
    value: [
      { ctrl: 'collection', label: 'Collection', type: 'currency', isLabel: true, display: (row: BulkRow) => row.collection },
      { ctrl: 'maxAmount', label: 'Maximum', type: 'currency', isLabel: true, display: (row: BulkRow) => row.maxAmount },
      { ctrl: 'debitType', label: 'Debit Type', type: 'text', isLabel: true },
    ],
  },
  {
    label: 'Scheme & Validity',
    value: [
      { ctrl: 'frequency', label: 'Freq', type: 'text', isLabel: true },
      { ctrl: 'startDate', label: 'Start', type: 'text', isLabel: true },
      { ctrl: 'endDate', label: 'End', type: 'text', isLabel: true },
      { ctrl: 'skip', label: 'Skip', type: 'text', isLabel: true },
    ],
  },
  {
    label: 'Category / Reference',
    value: [
      { ctrl: 'catCode', label: 'Category', type: 'text', isLabel: true, display: (row: BulkRow) => `${row.catCode} – ${row.catDesc}` },
      { ctrl: 'utilityCode', label: 'Utility', type: 'text', isLabel: true },
      { ctrl: 'sref', label: 'SREF', type: 'text', isLabel: true },
      { ctrl: 'appNo', label: 'App No', type: 'text', isLabel: true },
    ],
  },
  {
    label: 'Status',
    value: [
      { ctrl: 'mandateType', label: '', type: 'chip', isLabel: false },
      { ctrl: 'sequence', label: '', type: 'chip', isLabel: false },
      { ctrl: 'submitted', label: '', type: 'status', isLabel: false, display: (row: BulkRow) => (row.submitted ? 'Submitted' : 'Pending') },
    ],
  },
];
