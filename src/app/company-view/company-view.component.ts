import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';

interface Company {
  id: string;
  name: string;
  org: string;
  pan: string;
  gst: string;
  email: string;
  mobile: string;
}

@Component({
  selector: 'app-company-view',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent, HeaderComponent],
  templateUrl: './company-view.component.html',
  styleUrl: './company-view.component.scss',
})
export class CompanyViewComponent {
  companies: Company[] = [
    {
      id: '1',
      name: 'Thillais Analytical Solutions Private Limited',
      org: 'Private limited',
      pan: 'AAICT1844L',
      gst: '29AAICT1844L1ZU',
      email: 'rajkumar@gmail.com',
      mobile: '9791868666',
    },
  ];

  viewCompanyOpen = false;
  selectedCompany: Company | null = null;

  constructor(private router: Router) {}

  pad(id: string): string {
    return id.padStart(2, '0');
  }

  viewCompany(company: Company): void {
    this.selectedCompany = company;
    this.viewCompanyOpen = true;
  }

  closeViewCompany(): void {
    this.viewCompanyOpen = false;
  }

  editCompany(company: Company): void {
    this.router.navigate(['/company-add'], {
      queryParams: { edit: '1', name: company.name, pan: company.pan, gst: company.gst },
    });
  }
}
