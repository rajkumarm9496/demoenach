import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { TableComponent } from '../shared/components/table/table.component';
import { NotificationCenterService } from '../shared/services/notification-center.service';
import { TODAY_COLUMNS } from './presentation-today.columns';
import { TodayRecord } from './presentation-today.model';

@Component({
  selector: 'app-presentation-today',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent, HeaderComponent, TableComponent],
  templateUrl: './presentation-today.component.html',
  styleUrl: './presentation-today.component.scss',
})
export class PresentationTodayComponent implements OnInit {
  readonly columns = TODAY_COLUMNS;

  records: TodayRecord[] = [
    { customer: 'Ramadass A', location: 'LOC001 — Sanjay Nagar', appId: '4354543534', umrn: 'YESB7020109261000437', due: '01 Sep 2026', today: '₹1,000', status: 'due', reminder: 'sent', missed: false },
    { customer: 'Kavitha S', location: 'LOC004 — Anna Nagar', appId: '4354543611', umrn: 'HDFC0020109261000129', due: '01 Sep 2026', today: '₹2,500', status: 'collected', reminder: 'sent', missed: false },
    { customer: 'Mohan Kumar', location: 'LOC002 — RS Puram', appId: '4354543689', umrn: 'SBIN0020109261000284', due: '01 Sep 2026', today: '₹550', status: 'due', reminder: 'missed', missed: true },
    { customer: 'Priya Dharshini', location: 'LOC003 — Gandhipuram', appId: '4354543720', umrn: 'ICIC0020109261000957', due: '01 Sep 2026', today: '₹4,200', status: 'due', reminder: 'missed', missed: true },
  ];

  activeFilter: 'all' | 'missed' = 'all';
  selectedRows: TodayRecord[] = [];

  constructor(private notifCenter: NotificationCenterService) {}

  ngOnInit(): void {
    // Raise a bell notification for every missed-call record. push() is id-deduped,
    // so re-visiting this page never creates duplicate entries.
    this.records
      .filter(r => r.missed)
      .forEach(r =>
        this.notifCenter.push({
          id: `missed-${r.appId}`,
          title: 'Missed reminder call',
          message: `${r.customer} — reminder call for today's ${r.today} collection went unanswered.`,
          link: '/presentation-today',
          category: 'missed-call',
        }),
      );
  }

  get visibleRecords(): TodayRecord[] {
    return this.records.filter(r => this.activeFilter === 'all' || r.missed);
  }

  get missedCount(): number {
    return this.records.filter(r => r.missed).length;
  }

  get checkedCount(): number {
    return this.selectedRows.length;
  }

  setFilter(filter: 'all' | 'missed'): void {
    this.activeFilter = filter;
    this.selectedRows = [];
  }

  onSelectedRowsChange(rows: any[]): void {
    this.selectedRows = rows;
  }
}
