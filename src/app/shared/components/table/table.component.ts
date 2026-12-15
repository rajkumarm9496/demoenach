import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DropdownMenuComponent } from '../dropdown-menu/dropdown-menu.component';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { resolveStatusTone } from '../../utils/status-tone';
import { TableActionEvent, TableActionType, TableCellEditEvent, TableColumnDef, TableFilterOption, TableMenuItem } from './table.types';

/**
 * Reusable data table. A screen only ever supplies configuration
 * (`colList`, `rowData`, which actions/columns/filters to show) and reacts
 * to emitted events — it never renders its own <table> markup. This is the
 * single table component for the whole app; see mandate-bulk for the
 * reference integration (column config lives in its own *.columns.ts file,
 * exactly like a form's *.schema.ts).
 *
 * Ported from the team's existing vanghee-table design (same Input/Output
 * contract, col_List shape, action-key system, checkbox selection,
 * freeze columns, search+filter, date range, pagination, mobile card
 * fallback) — restyled with this project's own CSS variables and inline
 * SVG icons instead of Tailwind/FontAwesome, since neither is used
 * anywhere else in this codebase.
 */
@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DropdownMenuComponent, StatusBadgeComponent],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent {
  // ---- Column & row data -------------------------------------------------
  @Input({ required: true }) colList: TableColumnDef[] = [];
  @Input() rowData: readonly any[] = [];
  @Input() emptyMessage = 'No records found';

  // ---- Toolbar: search / filter / date range / upload / download --------
  @Input() showForm = true;
  @Input() showFilter = false;
  @Input() filterOptions: TableFilterOption[] = [{ label: 'All', value: 'all' }];
  @Input() filterBy = 'all';
  @Output() filterByChange = new EventEmitter<string>();
  @Output() globalSearchChange = new EventEmitter<string>();

  @Input() showDateFilter = false;
  @Output() submitEvent = new EventEmitter<{ fromDate: string; toDate: string }>();

  @Input() showUpload = false;
  @Output() ejectClickUpload = new EventEmitter<void>();

  @Input() showDownload = false;
  @Input() downloadUrl = '';
  @Input() downloadFileName = 'template.xlsx';

  // ---- Row selection ------------------------------------------------------
  @Input() showCheckboxColumn = false;
  @Input() isRowSelectable: (row: any) => boolean = () => true;
  @Output() ejectSelectedRows = new EventEmitter<any[]>();
  @Input() showBulkUploadButton = false;
  @Input() bulkUploadLabel = 'Bulk Upload';
  @Output() ejectBulkUploadIds = new EventEmitter<any[]>();

  // ---- Row actions ----------------------------------------------------
  @Input() actionFlag = true;
  @Input() action: (TableActionType | string)[] = [];
  @Input() showDropDown = false;
  @Input() menuItems: TableMenuItem[] = [];
  @Input() isActionDisabled: (row: any, action: string) => boolean = () => false;
  @Output() ejectActionType = new EventEmitter<TableActionEvent>();
  @Output() ejectUrlFn = new EventEmitter<any>();
  /** Emitted when a `type: 'input'` cell is edited (change/blur) — the row + ctrl + new value; the parent owns applying it. */
  @Output() cellEdit = new EventEmitter<TableCellEditEvent>();

  // ---- Sticky / frozen columns -------------------------------------------
  /** Column labels to freeze (pin) to the left; also accepts the token 'LAST' or 'ACTION' to pin the last data column / action column to the right. */
  @Input() freezeColumnNames: string[] = [];

  // ---- Pagination ----------------------------------------------------
  @Input() rowsPerPageOption = [5, 10, 20, 50];
  itemsPerPage = 5;
  currentPage = 1;

  readonly form: FormGroup;
  globalSearch = '';
  selectedRows = new Set<any>();
  selectAllChecked = false;

  constructor(private fb: FormBuilder) {
    const today = new Date().toLocaleDateString('en-CA');
    this.form = this.fb.group({ fromDate: today, toDate: today });
  }

  // ---- Toolbar handlers ----------------------------------------------
  onGlobalSearchChange(value: string): void {
    this.globalSearch = value;
    this.globalSearchChange.emit(value);
    this.currentPage = 1;
  }

  onFilterTypeChange(event: Event): void {
    this.filterBy = (event.target as HTMLSelectElement).value;
    this.filterByChange.emit(this.filterBy);
    this.currentPage = 1;
  }

  onSubmit(): void {
    this.submitEvent.emit(this.form.getRawValue());
  }

  onClickUpload(): void {
    this.ejectClickUpload.emit();
  }

  // ---- Filtering / pagination ------------------------------------------
  get filteredData(): any[] {
    const term = this.globalSearch.toLowerCase().trim();
    if (!term) return [...this.rowData];

    if (this.filterBy !== 'all') {
      return this.rowData.filter(row => String(this.cellValue(row, this.filterBy) ?? '').toLowerCase().includes(term));
    }
    return this.rowData.filter(row => Object.values(row).some(v => String(v ?? '').toLowerCase().includes(term)));
  }

  get paginatedData(): any[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredData.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredData.length / this.itemsPerPage));
  }

  get totalEntries(): number {
    return this.filteredData.length;
  }

  get hasRows(): boolean {
    return this.rowData.length > 0;
  }

  get colSpan(): number {
    return this.colList.length + (this.actionFlag || this.showDropDown ? 1 : 0) + (this.showCheckboxColumn ? 1 : 0);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }
  prevPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }
  onRowsPerPageChange(event: Event): void {
    this.itemsPerPage = Number((event.target as HTMLSelectElement).value);
    this.currentPage = 1;
  }

  // ---- Selection --------------------------------------------------------
  get hasSelection(): boolean {
    return this.selectedRows.size > 0;
  }

  isRowSelected(row: any): boolean {
    return this.selectedRows.has(row);
  }

  toggleAllCheckboxes(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.selectAllChecked = checked;
    const next = new Set<any>();
    if (checked) {
      this.paginatedData.filter(r => this.isRowSelectable(r)).forEach(r => next.add(r));
    }
    this.selectedRows = next;
    this.ejectSelectedRows.emit([...this.selectedRows]);
  }

  onRowCheckChange(row: any, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    const next = new Set(this.selectedRows);
    checked ? next.add(row) : next.delete(row);
    this.selectedRows = next;
    this.selectAllChecked = this.paginatedData.length > 0 && this.paginatedData.every(r => next.has(r));
    this.ejectSelectedRows.emit([...this.selectedRows]);
  }

  onBulkUpload(): void {
    const rows = [...this.selectedRows];
    if (rows.length === 0) return;
    this.ejectBulkUploadIds.emit(rows.map((r: any) => r.id ?? r));
  }

  // ---- Cell rendering helpers ------------------------------------------
  cellValue(row: any, ctrl: string): any {
    return ctrl.split('.').reduce((acc: any, k) => (acc == null ? acc : acc[k]), row);
  }

  /** Resolves a column value's `display` override if supplied, else the raw field value. */
  resolve(row: any, v: { ctrl: string; display?: (row: any) => string }): any {
    return v.display ? v.display(row) : this.cellValue(row, v.ctrl);
  }

  /** Tone lookup shared with <app-status-badge> so both agree on what ACTIVE/FAILED/etc. mean. */
  statusTone(value: string) {
    return resolveStatusTone(value);
  }

  // ---- Row actions --------------------------------------------------
  canShowAction(action: string): boolean {
    return this.action.includes(action);
  }

  isDisabled(row: any, action: string): boolean {
    return this.isActionDisabled(row, action);
  }

  handleAction(action: string, data: any): void {
    this.ejectActionType.emit({ action, data });
  }

  onEjectUrl(value: any): void {
    this.ejectUrlFn.emit(value);
  }

  onCellEdit(row: any, ctrl: string, value: string): void {
    this.cellEdit.emit({ row, ctrl, value });
  }

  // ---- Sticky column helpers ---------------------------------------------
  private get normalizedFreezeColumns(): Set<string> {
    return new Set(this.freezeColumnNames.map(c => c?.trim()).filter(Boolean));
  }

  private hasActionColumn(): boolean {
    return this.actionFlag || this.showDropDown;
  }

  getColumnStickyClass(label: string, index: number): string {
    const freeze = this.normalizedFreezeColumns;
    const isLastDataColumn = index === this.colList.length - 1;
    if (isLastDataColumn && (freeze.has('LAST') || freeze.has('last')) && !this.hasActionColumn()) {
      return 'sticky-right';
    }
    if (freeze.has(label)) return 'sticky-left';
    return '';
  }

  getActionStickyClass(): string {
    const freeze = this.normalizedFreezeColumns;
    const freezeByLast = (freeze.has('LAST') || freeze.has('last')) && this.hasActionColumn();
    const freezeByToken = freeze.has('ACTION') || freeze.has('action');
    return freezeByLast || freezeByToken ? 'sticky-right' : '';
  }
}
