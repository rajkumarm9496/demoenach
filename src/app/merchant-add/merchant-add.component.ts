import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';
import { MERCHANT_TYPE_OPTIONS, buildMerchantForm } from './merchant-add.schema';

@Component({
  selector: 'app-merchant-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SidebarComponent, HeaderComponent, FormFieldComponent],
  templateUrl: './merchant-add.component.html',
  styleUrl: './merchant-add.component.scss',
})
export class MerchantAddComponent {
  isEdit = false;
  readonly merchantTypeOptions = MERCHANT_TYPE_OPTIONS;
  readonly form: FormGroup;

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router) {
    this.form = buildMerchantForm(this.fb);
  }

  ngOnInit(): void {
    // Prefill from ?edit=1&... query params, mirroring the original "Edit" action from the merchant list.
    const params = this.route.snapshot.queryParamMap;
    if (params.get('edit') !== '1') return;

    this.isEdit = true;
    let merchantType = '';
    const val = params.get('merchantType');
    if (val) {
      merchantType = this.merchantTypeOptions.find(o => o.toLowerCase().startsWith(val.trim().toLowerCase())) ?? '';
    }
    this.form.patchValue({
      merchantType,
      name: params.get('name') ?? '',
      contactName: params.get('contactName') ?? '',
      email: params.get('email') ?? '',
      sponsorBankCode: params.get('bankName') ?? '',
      sponsorName: params.get('bankName') ?? '',
      sponsorAcNo: params.get('bankAcNo') ?? '',
      sponsorIfsc: params.get('ifsc') ?? '',
    });
  }

  get pageTitle(): string {
    return this.isEdit ? 'Edit merchant' : 'Create merchant';
  }

  get breadcrumbCurrent(): string {
    return this.isEdit ? '/ Edit merchant' : '/ Add merchant';
  }

  get submitLabel(): string {
    return this.isEdit ? 'Save changes' : 'Add merchant';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.router.navigate(['/merchant-view']);
  }
}
