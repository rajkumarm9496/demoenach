/**
 * Shape of a single value rendered inside a column's cell. A column can
 * stack more than one of these (e.g. a "Customer & Account" column showing
 * name, account no, IFSC and mobile all in one cell) — the first value in
 * the array is rendered as the cell's bold headline, the rest as
 * label/value rows underneath. This mirrors the col_List contract from the
 * reference vanghee-table implementation.
 */
export interface TableColumnValue {
  /** Dot-path into the row object, e.g. "name" or "address.city". */
  ctrl: string;
  /** Shown as a small label ahead of the value when isLabel is true. */
  label: string;
  type: 'text' | 'date' | 'currency' | 'url' | 'checkbox' | 'status' | 'chip' | 'input';
  isLabel: boolean;
  /** Optional custom formatter; overrides the default type-based rendering. */
  display?: (row: any) => string;
}

export interface TableColumnDef {
  label: string;
  value: TableColumnValue[];
}

/** Action keys the table knows how to render a button for out of the box. */
export type TableActionType = 'EDIT' | 'VIEW' | 'DELETE' | 'SEND' | 'CANCEL' | 'SUSPEND' | 'CHECK';

export interface TableActionEvent {
  action: TableActionType | string;
  data: any;
}

export interface TableCellEditEvent {
  row: any;
  ctrl: string;
  value: string;
}

export interface TableFilterOption {
  label: string;
  value: string;
}

export interface TableMenuItem {
  label: string;
  action: string;
}
