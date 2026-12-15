import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';
import {
  ACCT_TYPE_OPTIONS,
  DEBIT_TYPE_OPTIONS,
  FREQUENCY_OPTIONS,
  SEQUENCE_TYPE_OPTIONS,
  buildMandateForm,
} from './mandate-emandate.schema';

@Component({
  selector: 'app-mandate-emandate',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SidebarComponent, HeaderComponent, FormFieldComponent],
  templateUrl: './mandate-emandate.component.html',
  styleUrl: './mandate-emandate.component.scss',
})
export class MandateEmandateComponent {
  isEdit = false;
  readonly acctTypeOptions = ACCT_TYPE_OPTIONS;
  readonly sequenceTypeOptions = SEQUENCE_TYPE_OPTIONS;
  readonly debitTypeOptions = DEBIT_TYPE_OPTIONS;
  readonly frequencyOptions = FREQUENCY_OPTIONS;
  readonly form: FormGroup;

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router) {
    this.form = buildMandateForm(this.fb);
  }

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    if (params.get('edit') !== '1') return;

    this.isEdit = true;
    const patch: Record<string, string> = {};
    if (params.has('customer')) {
      patch['customerName'] = params.get('customer') ?? '';
      patch['acctHolderName'] = params.get('customer') ?? '';
    }
    if (params.has('applicationNo')) patch['applicationNo'] = params.get('applicationNo') ?? '';
    if (params.has('min')) patch['minAmount'] = params.get('min') ?? '';
    if (params.has('max')) patch['maxAmount'] = params.get('max') ?? '';
    if (params.has('start')) patch['collectionDate'] = this.toDateInput(params.get('start'));
    if (params.has('end')) patch['lastCollectionDate'] = this.toDateInput(params.get('end'));
    if (params.has('location')) patch['location'] = params.get('location') ?? '';
    this.form.patchValue(patch);

    if (params.has('referenceNo')) this.form.controls['referenceNo'].setValue(params.get('referenceNo'));
  }

  private toDateInput(str: string | null): string {
    if (!str) return '';
    const months: Record<string, string> = {
      jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
      jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
    };
    const m = str.trim().match(/^(\d{1,2})\s+([A-Za-z]{3})\w*\s+(\d{4})$/);
    if (m) {
      const mon = months[m[2].toLowerCase().slice(0, 3)];
      if (mon) return `${m[3]}-${mon}-${m[1].padStart(2, '0')}`;
    }
    return str;
  }

  get pageTitle(): string {
    return this.isEdit ? 'Edit mandate' : 'E-Mandate';
  }

  get breadcrumbCurrent(): string {
    return this.isEdit ? 'E-Mandate / Edit request' : 'E-Mandate / Create request';
  }

  get submitLabel(): string {
    return this.isEdit ? 'Update request' : 'Create request';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.router.navigate(['/mandate-dashboard']);
  }
}
