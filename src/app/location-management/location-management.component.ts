import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';
import { TableComponent } from '../shared/components/table/table.component';
import { buildLocationForm } from './location-management.schema';
import { LOCATION_COLUMNS } from './location-management.columns';

interface LocationRow {
  code: string;
  name: string;
}

@Component({
  selector: 'app-location-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SidebarComponent, HeaderComponent, FormFieldComponent, TableComponent],
  templateUrl: './location-management.component.html',
  styleUrl: './location-management.component.scss',
})
export class LocationManagementComponent {
  readonly form: FormGroup;
  readonly columns = LOCATION_COLUMNS;

  locations: LocationRow[] = [
    { code: 'LOC002', name: 'Bangalore' },
    { code: 'LOC003', name: 'Chennai' },
    { code: 'LOC004', name: 'Madurai' },
    { code: 'LOC007', name: 'chennai' },
    { code: 'LOC008', name: 'Chennai' },
  ];

  constructor(private fb: FormBuilder) {
    this.form = buildLocationForm(this.fb);
  }

  saveLocation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = (this.form.value.branchName as string).trim();
    const nextNo = this.locations.length + 2;
    this.locations.push({ code: `LOC${String(nextNo).padStart(3, '0')}`, name });
    this.form.reset();
  }

  cancel(): void {
    this.form.reset();
  }
}
