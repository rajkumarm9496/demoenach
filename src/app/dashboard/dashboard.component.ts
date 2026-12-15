import { Component, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';

interface BusinessTypeStats {
  data: number[];
  metricLabel: string;
  metricValue: string;
  delta: string;
  stages: {
    s01: number; s02: number; s03: number; b03: number;
    s04: number; b04: number; s05: number; b05a: number; b05b: number; s06: number;
  };
}

interface Bar {
  x: number; y: number; width: number; height: number; peak: boolean;
}
interface GridLine {
  y: number; value: number;
}
interface DayLabel {
  x: number; day: number;
}

const BUSINESS_TYPE_DATA: Record<string, BusinessTypeStats> = {
  'Physical Mandate': {
    data: [95,235,375,155,300,90,225,360,140,270,235,105,350,140,255,190,335,100,190,195,405,180,80,375,225,150,335,180,80,230],
    metricLabel: 'Physical mandate volume — this month',
    metricValue: '10,000',
    delta: 'Trending up, day 21 was the peak',
    stages: { s01:12500, s02:1800, s03:10200, b03:500, s04:9600, b04:300, s05:9100, b05a:120, b05b:80, s06:8900 },
  },
  'E-Mandate': {
    data: [140,180,220,260,190,310,250,275,300,210,265,330,280,240,355,290,225,380,260,300,340,395,270,255,310,285,330,260,245,300],
    metricLabel: 'E-Mandate volume — this month',
    metricValue: '18,450',
    delta: 'Trending up, day 22 was the peak',
    stages: { s01:22000, s02:2600, s03:19200, b03:900, s04:18000, b04:600, s05:17100, b05a:250, b05b:150, s06:16700 },
  },
  'E-Sign': {
    data: [50,90,120,80,150,60,100,175,70,130,110,55,160,85,140,95,180,65,120,100,210,90,45,190,115,80,170,95,40,120],
    metricLabel: 'E-Sign volume — this month',
    metricValue: '4,320',
    delta: 'Trending up, day 21 was the peak',
    stages: { s01:5200, s02:640, s03:4400, b03:160, s04:4100, b04:100, s05:3900, b05a:60, b05b:40, s06:3780 },
  },
  'Mandate Presentation': {
    data: [200,260,180,320,240,290,350,210,275,330,255,300,380,220,340,265,310,360,245,290,400,315,260,395,280,330,300,255,270,320],
    metricLabel: 'Mandate presentation volume — this month',
    metricValue: '24,900',
    delta: 'Trending up, day 21 was the peak',
    stages: { s01:29500, s02:3200, s03:26100, b03:1100, s04:24800, b04:750, s05:23600, b05a:320, b05b:210, s06:23000 },
  },
  'Aadhar': {
    data: [30,55,40,70,50,85,60,45,95,65,50,100,75,60,110,80,55,120,85,70,130,90,65,140,95,75,150,100,70,120],
    metricLabel: 'Aadhar verification volume — this month',
    metricValue: '2,150',
    delta: 'Trending up, day 27 was the peak',
    stages: { s01:2600, s02:340, s03:2200, b03:80, s04:2080, b04:50, s05:2000, b05a:30, b05b:20, s06:1940 },
  },
};

const W = 1200, H = 320, PAD_L = 34, PAD_B = 24, PAD_T = 10;
const MAX = 400;
const PLOT_W = W - PAD_L - 10;
const PLOT_H = H - PAD_T - PAD_B;
const BAR_GAP = 6;

const BANK_ACCOUNTS = [
  'NACH00000000065952 — YES Bank',
  'NACH00000000071234 — HDFC Bank',
  'NACH00000000088417 — ICICI Bank',
  'NACH00000000093026 — Axis Bank',
];

const DATE_RANGES = ['Today', 'Yesterday', 'This week', 'This month', 'Last 30 days'];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  readonly chartViewBox = `0 0 ${W} ${H}`;
  readonly businessTypes = Object.keys(BUSINESS_TYPE_DATA);
  readonly bankAccounts = BANK_ACCOUNTS;
  readonly dateRanges = DATE_RANGES;

  businessTypeOpen = false;
  selectedBusinessType = 'E-Sign';

  bankDropdownOpen = false;
  selectedBankAccount = BANK_ACCOUNTS[0];

  dateRangeOpen = false;
  selectedDateRange = DATE_RANGES[0];

  constructor(private hostRef: ElementRef<HTMLElement>) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.hostRef.nativeElement.contains(event.target as Node)) return;
    this.businessTypeOpen = false;
    this.bankDropdownOpen = false;
    this.dateRangeOpen = false;
  }

  get stats(): BusinessTypeStats {
    return BUSINESS_TYPE_DATA[this.selectedBusinessType];
  }

  get bars(): Bar[] {
    const data = this.stats.data;
    const barW = PLOT_W / data.length - BAR_GAP;
    const localMax = Math.max(...data, MAX);
    const peakIndex = data.indexOf(Math.max(...data));
    return data.map((v, i) => {
      const x = PAD_L + i * (barW + BAR_GAP);
      const h = (v / localMax) * PLOT_H;
      const y = PAD_T + PLOT_H - h;
      return { x, y, width: barW, height: h, peak: i === peakIndex };
    });
  }

  get gridLines(): GridLine[] {
    const localMax = Math.max(...this.stats.data, MAX);
    return [0, 100, 200, 300, 400].map(v => ({
      value: v,
      y: PAD_T + PLOT_H - (v / localMax) * PLOT_H,
    }));
  }

  get dayLabels(): DayLabel[] {
    const data = this.stats.data;
    const barW = PLOT_W / data.length - BAR_GAP;
    return [1, 5, 10, 15, 20, 25, 30].map(d => ({
      day: d,
      x: PAD_L + (d - 1) * (barW + BAR_GAP) + barW / 2,
    }));
  }

  get gridRightX(): number {
    return W - 6;
  }

  get chartBottomY(): number {
    return H - 4;
  }

  formatINR(n: number): string {
    return '₹' + n.toLocaleString('en-IN');
  }

  toggleBusinessTypeDropdown(e: Event): void {
    e.stopPropagation();
    this.businessTypeOpen = !this.businessTypeOpen;
  }

  selectBusinessType(name: string): void {
    this.selectedBusinessType = name;
    this.businessTypeOpen = false;
  }

  toggleBankDropdown(e: Event): void {
    e.stopPropagation();
    this.bankDropdownOpen = !this.bankDropdownOpen;
  }

  selectBankAccount(account: string): void {
    this.selectedBankAccount = account;
    this.bankDropdownOpen = false;
  }

  toggleDateRangeDropdown(e: Event): void {
    e.stopPropagation();
    this.dateRangeOpen = !this.dateRangeOpen;
  }

  selectDateRange(range: string): void {
    this.selectedDateRange = range;
    this.dateRangeOpen = false;
  }
}
