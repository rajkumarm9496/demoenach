import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';

interface Merchant {
  merchantName: string;
  merchantType: string;
  name: string;
  email: string | null;
  mobile: string;
  bankName: string;
  bankAcNo: string;
  ifsc: string;
  status: string;
  statusLabel: string;
}

@Component({
  selector: 'app-merchant-view',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent, HeaderComponent],
  templateUrl: './merchant-view.component.html',
  styleUrl: './merchant-view.component.scss',
})
export class MerchantViewComponent {
  merchants: Merchant[] = [
    {
      merchantName: 'THILLAIS ANALYTICAL SOLUTIONS PRIVATE LIMITED',
      merchantType: 'U099',
      name: 'THILLAIS ANALYTICAL SOLUTIONS PRIVATE LIMITED',
      email: 'vasanthakumar.m@vanghee.com',
      mobile: '8124050631',
      bankName: 'YES BANK',
      bankAcNo: '00228130010601',
      ifsc: 'YESB0000001',
      status: 'active', statusLabel: 'Active',
    },
    {
      merchantName: 'THILLAIS ANALYTICAL SOLUTIONS PRIVATE LIMITED',
      merchantType: 'U099',
      name: 'Vasanth',
      email: null,
      mobile: '8124050631',
      bankName: 'STATE BANK OF INDIA',
      bankAcNo: '886547964123',
      ifsc: 'SBIN000001',
      status: 'active', statusLabel: 'Active',
    },
    {
      merchantName: 'THILLAIS ANALYTICAL SOLUTIONS PRIVATE LIMITED',
      merchantType: 'U099',
      name: 'Vasanthakumar',
      email: 'vasanthakumar.m@vanghee.com',
      mobile: '8124050631',
      bankName: 'YES BANK',
      bankAcNo: '00228130010601',
      ifsc: 'YESB0000001',
      status: 'active', statusLabel: 'Active',
    },
    {
      merchantName: 'THILLAIS ANALYTICAL SOLUTIONS PRIVATE LIMITED',
      merchantType: 'T001',
      name: 'Kathir',
      email: 'vasanthakumar.m@vanghee.com',
      mobile: '8124050631',
      bankName: 'YES BANK',
      bankAcNo: '345345345',
      ifsc: 'YESB0000001',
      status: 'active', statusLabel: 'Active',
    },
  ];

  viewMerchantOpen = false;
  selectedMerchant: Merchant | null = null;

  constructor(private router: Router) {}

  viewMerchant(m: Merchant): void {
    this.selectedMerchant = m;
    this.viewMerchantOpen = true;
  }

  closeViewMerchant(): void {
    this.viewMerchantOpen = false;
  }

  editMerchant(m: Merchant): void {
    this.router.navigate(['/merchant-add'], {
      queryParams: {
        edit: '1',
        merchantType: m.merchantType,
        name: m.name,
        contactName: m.merchantName,
        email: m.email || '',
        bankName: m.bankName,
        bankAcNo: m.bankAcNo,
        ifsc: m.ifsc,
      },
    });
  }
}
