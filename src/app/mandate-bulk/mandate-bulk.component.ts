import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';
import { TableComponent } from '../shared/components/table/table.component';
import { TableActionEvent } from '../shared/components/table/table.types';
import { buildEditBulkRowForm, buildUploadForm, LOCATION_OPTIONS, MERCHANT_OPTIONS } from './mandate-bulk.schema';
import { MANDATE_BULK_COLUMNS } from './mandate-bulk.columns';
import { BulkRow } from './mandate-bulk.model';
import { NotificationService } from '../shared/services/notification.service';
import { ConfirmationDialogComponent } from '../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-mandate-bulk',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SidebarComponent, HeaderComponent, FormFieldComponent, TableComponent, ConfirmationDialogComponent],
  templateUrl: './mandate-bulk.component.html',
  styleUrl: './mandate-bulk.component.scss',
})
export class MandateBulkComponent {
  /** Column config for <app-table> — the table renders purely from this + rowData. */
  readonly columns = MANDATE_BULK_COLUMNS;
  readonly actions = ['EDIT', 'SEND', 'DELETE'];

  bulkRows: BulkRow[] = [
    {
      name: 'Ramadass A', email: 'ramadass@vanghee.com', mobile: '9789949018',
      mandateType: 'INVOICE', sequence: 'RCUR',
      accNo: '453245342534', custIfsc: 'HDFC0001861', bank: 'HDFC BANK', accType: 'Savings', pan: '—',
      credIfsc: 'YESB0000001', credName: 'THILLAIS ANALYTICAL SOLUTIONS PVT LTD', credAcc: '00228130010601',
      collection: '10', maxAmount: '6000', debitType: 'Maximum Amount',
      frequency: 'Monthly', startDate: '12-10-2026', endDate: '12-10-2027', skip: '0',
      catCode: 'T001', catDesc: 'Tax Payment', utilityCode: 'NACH00000000000147',
      sref: 'SREF1788338631556', appNo: '345345435',
    },
    {
      name: 'Ramadass A', email: 'ramadass@vanghee.com', mobile: '9789949018',
      mandateType: 'INVOICE', sequence: 'RCUR',
      accNo: '563456423654', custIfsc: 'HDFC0001861', bank: 'HDFC BANK', accType: 'Savings', pan: '—',
      credIfsc: 'YESB0000001', credName: 'THILLAIS ANALYTICAL SOLUTIONS PVT LTD', credAcc: '00228130010601',
      collection: '20', maxAmount: '7000', debitType: 'Maximum Amount',
      frequency: 'Monthly', startDate: '12-10-2026', endDate: '12-10-2027', skip: '0',
      catCode: 'T001', catDesc: 'Tax Payment', utilityCode: 'NACH00000000000147',
      sref: 'SREF1788338631556', appNo: '3454354334',
    },
    {
      name: 'Ramadass A', email: 'ramadass@vanghee.com', mobile: '9789949018',
      mandateType: 'INVOICE', sequence: 'RCUR',
      accNo: '345654646345', custIfsc: 'HDFC0001861', bank: 'HDFC BANK', accType: 'Savings', pan: '—',
      credIfsc: 'YESB0000001', credName: 'THILLAIS ANALYTICAL SOLUTIONS PVT LTD', credAcc: '00228130010601',
      collection: '30', maxAmount: '80000', debitType: 'Maximum Amount',
      frequency: 'Monthly', startDate: '12-10-2026', endDate: '12-10-2027', skip: '0',
      catCode: 'T001', catDesc: 'Tax Payment', utilityCode: 'NACH00000000000147',
      sref: 'SREF1788338631556', appNo: '3534543534',
    },
  ];

  uploadModalOpen = false;
  editBulkOpen = false;
  editBulkIdx: number | null = null;
  readonly editForm: FormGroup;
  readonly uploadForm: FormGroup;
  readonly locationOptions = LOCATION_OPTIONS;
  readonly merchantOptions = MERCHANT_OPTIONS;

  constructor(private fb: FormBuilder, private notify: NotificationService) {
    this.editForm = buildEditBulkRowForm(this.fb);
    this.uploadForm = buildUploadForm(this.fb);
  }

  /** Single entry point for every row action the table emits — mirrors the
      bulk-upload reference's onsetAction() switch pattern. */
  onActionType(event: TableActionEvent): void {
    switch (event.action) {
      case 'EDIT':
        this.openEditBulkRow(this.bulkRows.indexOf(event.data));
        break;
      case 'SEND':
        this.submitBulkRow(this.bulkRows.indexOf(event.data));
        break;
      case 'DELETE':
        this.removeBulkRow(this.bulkRows.indexOf(event.data));
        break;
    }
  }

  /** Emitted by the table's checkbox-selection "Bulk Upload" footer button. */
  onBulkUploadIds(rows: any[]): void {
    if (!rows || rows.length === 0) return;
    let count = 0;
    rows.forEach((row: BulkRow) => {
      if (!row.submitted) {
        row.submitted = true;
        count++;
      }
    });
    this.notify.success(`${count} mandate(s) submitted for registration`);
  }

  openUploadModal(): void {
    this.uploadForm.reset({ location: '', merchant: '' });
    this.uploadModalOpen = true;
  }
  closeUploadModal(): void {
    this.uploadModalOpen = false;
  }

  /** Gate for the "Choose File" button — location & merchant must be picked first. */
  @ViewChild('fileInput') fileInputRef?: ElementRef<HTMLInputElement>;

  chooseFile(): void {
    if (this.uploadForm.invalid) {
      this.uploadForm.markAllAsTouched();
      this.notify.error('Select a Location and Merchant before choosing a file.');
      return;
    }
    this.fileInputRef?.nativeElement.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.xlsx')) {
      this.notify.error('Please choose a .xlsx file.');
      input.value = '';
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      this.notify.error('File is larger than 25 MB.');
      input.value = '';
      return;
    }

    // Real parsing/upload API call comes later — for now confirm the pick and close the modal,
    // matching how the rest of this prototype simulates a successful action.
    this.notify.success(`${file.name} selected — ready to upload.`);
    input.value = '';
    this.uploadModalOpen = false;
  }

  openEditBulkRow(i: number): void {
    if (i < 0) return;
    this.editBulkIdx = i;
    const r = this.bulkRows[i];
    this.editForm.reset({ collection: r.collection, maxAmount: r.maxAmount, endDate: r.endDate });
    this.editBulkOpen = true;
  }

  closeEditBulkRow(): void {
    this.editBulkOpen = false;
    this.editBulkIdx = null;
  }

  saveEditBulkRow(): void {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    if (this.editBulkIdx === null) return;
    const r = this.bulkRows[this.editBulkIdx];
    const { collection, maxAmount, endDate } = this.editForm.value;
    r.collection = collection;
    r.maxAmount = maxAmount;
    r.endDate = endDate;
    this.closeEditBulkRow();
    this.notify.success('Row updated');
  }

  confirmDialogOpen = false;
  private pendingAction: { kind: 'submit' | 'remove'; index: number } | null = null;

  get confirmTitle(): string {
    return this.pendingAction?.kind === 'remove' ? 'Remove row' : 'Submit for registration';
  }

  get confirmMessage(): string {
    return this.pendingAction?.kind === 'remove'
      ? 'Remove this row from the bulk upload?'
      : 'Submit this mandate for registration?';
  }

  get confirmIsDanger(): boolean {
    return this.pendingAction?.kind === 'remove';
  }

  submitBulkRow(i: number): void {
    if (i < 0) return;
    const r = this.bulkRows[i];
    if (r.submitted) return;
    this.pendingAction = { kind: 'submit', index: i };
    this.confirmDialogOpen = true;
  }

  removeBulkRow(i: number): void {
    if (i < 0) return;
    this.pendingAction = { kind: 'remove', index: i };
    this.confirmDialogOpen = true;
  }

  onConfirmAction(): void {
    if (!this.pendingAction) return;
    const { kind, index } = this.pendingAction;
    if (kind === 'submit') {
      this.bulkRows[index].submitted = true;
      this.notify.success('Submitted for registration');
    } else {
      this.bulkRows.splice(index, 1);
      this.notify.success('Row removed');
    }
    this.closeConfirmDialog();
  }

  closeConfirmDialog(): void {
    this.confirmDialogOpen = false;
    this.pendingAction = null;
  }


}
