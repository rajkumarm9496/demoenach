import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { NotificationCenterService } from '../shared/services/notification-center.service';
import { CCR_RECORDS, CcrRecord, CcrStatus, ccrStatusLabel } from './presentation-ccr.model';

type CcrFilter = 'all' | CcrStatus;

@Component({
  selector: 'app-presentation-ccr',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, SidebarComponent, HeaderComponent],
  templateUrl: './presentation-ccr.component.html',
  styleUrl: './presentation-ccr.component.scss',
})
export class PresentationCcrComponent {
  readonly records: CcrRecord[] = CCR_RECORDS;
  readonly statusLabel = ccrStatusLabel;

  activeFilter: CcrFilter = 'all';
  search = '';
  fromDate = '';
  toDate = '';

  toastShown = false;
  toastMsg = '';

  constructor(private notifCenter: NotificationCenterService) {}

  get filteredRecords(): CcrRecord[] {
    const q = this.search.trim().toLowerCase();
    return this.records.filter(r => {
      if (this.activeFilter !== 'all' && r.status !== this.activeFilter) return false;
      if (q && !(r.customer.toLowerCase().includes(q) || r.appId.toLowerCase().includes(q))) return false;
      if (this.fromDate && r.reqDate < this.fromDate) return false;
      if (this.toDate && r.reqDate > this.toDate) return false;
      return true;
    });
  }

  setFilter(f: CcrFilter): void {
    this.activeFilter = f;
  }

  formatReqDate(reqDate: string): string {
    return new Date(reqDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  updateStatus(record: CcrRecord, status: CcrStatus): void {
    record.status = status;
    this.toastMsg = status === 'approved' ? 'Request approved' : 'Request rejected';
    this.toastShown = true;
    setTimeout(() => (this.toastShown = false), 2400);
    this.notifCenter.markRead(record.notifId);
  }
}
