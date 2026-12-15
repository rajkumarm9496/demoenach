import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { TableComponent } from '../shared/components/table/table.component';
import { NOTIFICATION_COLUMNS } from './presentation-notification.columns';

interface NotificationRecord {
  customer: string; location: string; appId: string; umrn: string;
  due: string; amount: string; status: string; statusLabel: string;
}

@Component({
  selector: 'app-presentation-notification',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent, HeaderComponent, TableComponent],
  templateUrl: './presentation-notification.component.html',
  styleUrl: './presentation-notification.component.scss',
})
export class PresentationNotificationComponent {
  readonly columns = NOTIFICATION_COLUMNS;

  records: NotificationRecord[] = [
    { customer: 'Ramadass A', location: 'LOC001 — Sanjay Nagar', appId: '4354543534', umrn: 'YESB7020109261000437', due: '02 Sep 2026', amount: '₹1,000', status: 'active', statusLabel: 'Active' },
    { customer: 'Kavitha S', location: 'LOC004 — Anna Nagar', appId: '4354543611', umrn: 'HDFC0020109261000129', due: '03 Sep 2026', amount: '₹2,500', status: 'pending', statusLabel: 'Pending' },
    { customer: 'Mohan Kumar', location: 'LOC002 — RS Puram', appId: '4354543689', umrn: 'SBIN0020109261000284', due: '01 Sep 2026', amount: '₹550', status: 'overdue', statusLabel: 'Overdue' },
    { customer: 'Priya Dharshini', location: 'LOC003 — Gandhipuram', appId: '4354543720', umrn: 'ICIC0020109261000957', due: '05 Sep 2026', amount: '₹4,200', status: 'active', statusLabel: 'Active' },
  ];

  /** Populated by the table's ejectSelectedRows output — the single source of truth for what's checked. */
  selectedRows: NotificationRecord[] = [];
  toastShown = false;
  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(private router: Router) {}

  get checkedCount(): number {
    return this.selectedRows.length;
  }

  onSelectedRowsChange(rows: any[]): void {
    this.selectedRows = rows;
  }

  addToCart(): void {
    if (this.checkedCount === 0) return;
    this.toastShown = true;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => (this.toastShown = false), 2400);
  }

  goToCart(): void {
    this.router.navigate(['/presentation-cart']);
  }
}
