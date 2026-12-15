import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { TableComponent } from '../shared/components/table/table.component';
import { TableCellEditEvent } from '../shared/components/table/table.types';
import { CART_COLUMNS } from './presentation-cart.columns';
import { NotificationService } from '../shared/services/notification.service';

interface CartRecord {
  customer: string; location: string; umrn: string; account: string; due: string; amount: string;
}

@Component({
  selector: 'app-presentation-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, SidebarComponent, HeaderComponent, TableComponent],
  templateUrl: './presentation-cart.component.html',
  styleUrl: './presentation-cart.component.scss',
})
export class PresentationCartComponent {
  readonly columns = CART_COLUMNS;
  readonly actions = ['DELETE'];

  records: CartRecord[] = [
    { customer: 'Ramadass', location: 'LOC002 - Bangalore', umrn: 'ONMG70302092620000005', account: '675765765', due: '2026-09-04', amount: '5500' },
    { customer: 'Ram', location: 'LOC002 - Bangalore', umrn: 'ONMG70302092620000007', account: '4535435342423', due: '2026-09-04', amount: '675657' },
  ];

  selectedRows: CartRecord[] = [];

  constructor(private router: Router, private notify: NotificationService) {}

  onSelectedRowsChange(rows: any[]): void {
    this.selectedRows = rows;
  }

  onCellEdit(event: TableCellEditEvent): void {
    (event.row as any)[event.ctrl] = event.value;
    this.notify.success('Amount updated');
  }

  /** Single entry point for row actions the table emits (mirrors the bulk-upload reference's onsetAction switch). */
  onActionType(event: { action: string; data: CartRecord }): void {
    if (event.action === 'DELETE') {
      this.removeRecord(event.data);
    }
  }

  removeRecord(r: CartRecord): void {
    const idx = this.records.indexOf(r);
    if (idx > -1) this.records.splice(idx, 1);
    this.notify.success('Customer removed');
  }

  addCustomer(): void {
    this.router.navigate(['/presentation-notification']);
  }

  sendReminder(): void {
    if (this.selectedRows.length === 0) {
      this.notify.warning('Select at least one customer to remind');
      return;
    }
    this.notify.success('Reminder sent to selected customers');
  }
}
