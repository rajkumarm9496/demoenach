import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { StatusBadgeComponent } from '../shared/components/status-badge/status-badge.component';
import { FormFieldComponent, SelectOption } from '../shared/components/form-field/form-field.component';
import { NotificationService } from '../shared/services/notification.service';
import { ConfirmationDialogComponent } from '../shared/components/confirmation-dialog/confirmation-dialog.component';

interface MandateRecord {
  customer: string; bank: string; min: string; max: string;
  start: string; end: string; status: string; statusLabel: string;
  sponsorBank: string; location: string; utilityCode: string;
  createdAt: string; umrn: string; applicationNo: string; referenceNo: string;
  noOfSkip: string; authMode: string; editable: boolean;
  open?: boolean; flagged?: boolean;
}

@Component({
  selector: 'app-mandate-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink, SidebarComponent, HeaderComponent, StatusBadgeComponent, FormFieldComponent, ConfirmationDialogComponent],
  templateUrl: './mandate-dashboard.component.html',
  styleUrl: './mandate-dashboard.component.scss',
})
export class MandateDashboardComponent {
  segment: 'nach' | 'physical' = 'nach';

  readonly filterOptions: SelectOption[] = [
    { label: 'All', value: 'all' },
    { label: 'Initiated', value: 'initiated' },
    { label: 'Success', value: 'success' },
    { label: 'Failed', value: 'failed' },
    { label: 'Blocked', value: 'blocked' },
  ];
  readonly filtersForm: FormGroup;

  records: MandateRecord[] = [
    {
      customer: 'Ramadass A', bank: 'HDFC Bank', min: '₹1,000', max: '₹55,000',
      start: '24 Sep 2026', end: '24 Aug 2027', status: 'initiated', statusLabel: 'Initiated',
      sponsorBank: 'Yes Bank', location: 'LOC001 — Sanjay Nagar', utilityCode: 'NACH00000000065952',
      createdAt: '01 Sep 2026', umrn: '—', applicationNo: '4354543534', referenceNo: 'NACH1788251418484',
      noOfSkip: '0', authMode: '—', editable: true,
    },
    {
      customer: 'Ramadass A', bank: 'State Bank of India', min: '₹10', max: '₹100',
      start: '02 Sep 2026', end: '03 Sep 2026', status: 'failed', statusLabel: 'Failed',
      sponsorBank: 'Yes Bank', location: 'LOC001 — Sanjay Nagar', utilityCode: 'NACH00000000065952',
      createdAt: '01 Sep 2026', umrn: 'YESB7020109261000437', applicationNo: '576547543', referenceNo: 'NACH1788242817173',
      noOfSkip: '0', authMode: 'Debit card', editable: false,
    },
    {
      customer: 'Kavitha S', bank: 'HDFC Bank', min: '₹500', max: '₹25,000',
      start: '10 Sep 2026', end: '10 Sep 2027', status: 'success', statusLabel: 'Success',
      sponsorBank: 'Yes Bank', location: 'LOC001 — Sanjay Nagar', utilityCode: 'NACH00000000065952',
      createdAt: '05 Sep 2026', umrn: 'YESB7020109261009981', applicationNo: '4354543611', referenceNo: 'NACH1788251497221',
      noOfSkip: '0', authMode: 'Net banking', editable: false,
    },
  ];

  constructor(private router: Router, private notify: NotificationService, private fb: FormBuilder) {
    const today = new Date().toISOString().slice(0, 10);
    this.filtersForm = this.fb.group({
      filterBy: 'all',
      search: '',
      fromDate: today,
      toDate: today,
    });
  }

  /** Applies the "Filter by" status and free-text search to the raw records list. */
  get filteredRecords(): MandateRecord[] {
    const { filterBy, search } = this.filtersForm.value;
    const term = String(search ?? '').toLowerCase().trim();

    return this.records.filter(r => {
      const matchesStatus = !filterBy || filterBy === 'all' || r.status === filterBy;
      if (!matchesStatus) return false;
      if (!term) return true;
      return [r.customer, r.umrn, r.applicationNo, r.referenceNo].some(v => v.toLowerCase().includes(term));
    });
  }

  setSegment(seg: 'nach' | 'physical'): void {
    this.segment = seg;
  }

  toggleDetail(r: MandateRecord): void {
    r.open = !r.open;
  }

  goToEditMandate(r: MandateRecord): void {
    if (!r.editable) return;
    this.router.navigate(['/mandate-emandate'], {
      queryParams: {
        edit: '1',
        customer: r.customer,
        sponsorBank: r.sponsorBank,
        utilityCode: r.utilityCode,
        location: r.location,
        referenceNo: r.referenceNo,
        applicationNo: r.applicationNo,
        min: r.min,
        max: r.max,
        start: r.start,
        end: r.end,
      },
    });
  }

  confirmDialogOpen = false;
  private pendingRecord: MandateRecord | null = null;

  get confirmIsBlock(): boolean {
    return this.pendingRecord?.status !== 'blocked';
  }

  get confirmMessage(): string {
    return this.confirmIsBlock
      ? 'Block this mandate? Debits will be paused until it is unblocked.'
      : 'Unblock this mandate?';
  }

  toggleBlockMandate(r: MandateRecord): void {
    this.pendingRecord = r;
    this.confirmDialogOpen = true;
  }

  onConfirmBlockToggle(): void {
    const r = this.pendingRecord;
    if (!r) return;
    if (r.status === 'blocked') {
      r.status = 'initiated';
      r.statusLabel = 'Initiated';
      this.notify.success('Mandate unblocked');
    } else {
      r.status = 'blocked';
      r.statusLabel = 'Blocked';
      this.notify.warning('Mandate blocked');
    }
    this.closeConfirmDialog();
  }

  closeConfirmDialog(): void {
    this.confirmDialogOpen = false;
    this.pendingRecord = null;
  }

  toggleFlagMandate(r: MandateRecord): void {
    r.flagged = !r.flagged;
    r.flagged ? this.notify.warning('Mandate flagged for review') : this.notify.success('Flag removed');
  }

  // ---- Show QR (success mandates only) ----

  qrModalOpen = false;
  qrRecord: MandateRecord | null = null;

  showQr(r: MandateRecord): void {
    this.qrRecord = r;
    this.qrModalOpen = true;
  }

  closeQrModal(): void {
    this.qrModalOpen = false;
    this.qrRecord = null;
  }

  /** Deterministic placeholder QR-style grid keyed off the mandate's reference number
      (real QR encoding needs a dedicated library — this is a visual stand-in for the prototype). */
  get qrCells(): boolean[] {
    const seed = this.qrRecord?.referenceNo ?? '';
    let hash = 0;
    for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    const cells: boolean[] = [];
    for (let i = 0; i < 25 * 25; i++) {
      hash = (hash * 1103515245 + 12345) >>> 0;
      cells.push((hash >>> 16) % 3 !== 0);
    }
    return cells;
  }
}
