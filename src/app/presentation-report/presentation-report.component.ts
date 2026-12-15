import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { TableComponent } from '../shared/components/table/table.component';
import { REPORT_COLUMNS } from './presentation-report.columns';

interface ReportRecord {
  customer: string; txn: string; amount: string; status: 'success' | 'pending' | 'failed';
  account: string; ifsc: string; created: string;
}

@Component({
  selector: 'app-presentation-report',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent, HeaderComponent, TableComponent],
  templateUrl: './presentation-report.component.html',
  styleUrl: './presentation-report.component.scss',
})
export class PresentationReportComponent {
  readonly columns = REPORT_COLUMNS;

  records: ReportRecord[] = [
    { customer: 'Ramadass A', txn: 'TXN20260901034521', amount: '₹1,000', status: 'success', account: 'XXXXXX0437', ifsc: 'YESB0000702', created: '01 Sep 2026' },
    { customer: 'Kavitha S', txn: 'TXN20260901034588', amount: '₹2,500', status: 'pending', account: 'XXXXXX0129', ifsc: 'HDFC0002010', created: '01 Sep 2026' },
    { customer: 'Mohan Kumar', txn: 'TXN20260901034612', amount: '₹550', status: 'failed', account: 'XXXXXX0284', ifsc: 'SBIN0002010', created: '01 Sep 2026' },
    { customer: 'Priya Dharshini', txn: 'TXN20260901034670', amount: '₹4,200', status: 'success', account: 'XXXXXX0957', ifsc: 'ICIC0002010', created: '01 Sep 2026' },
    { customer: 'Suresh Babu', txn: 'TXN20260901034703', amount: '₹1,750', status: 'success', account: 'XXXXXX0512', ifsc: 'IOBA0002010', created: '01 Sep 2026' },
  ];

  lastSearchedRange = { fromDate: '', toDate: '' };

  /** Mirrors the bulk-upload reference's onFormSubmit() — the table's date-range search button. */
  onDateSearch(range: { fromDate: string; toDate: string }): void {
    this.lastSearchedRange = range;
  }

  downloadExcel(): void {
    const { fromDate, toDate } = this.lastSearchedRange;
    const range = fromDate && toDate ? ` for ${fromDate} to ${toDate}` : '';
    alert('Downloading Excel' + range);
  }
}
