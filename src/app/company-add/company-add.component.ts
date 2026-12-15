import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';
import { NotificationCenterService } from '../shared/services/notification-center.service';
import {
  BUSINESS_TYPE_OPTIONS,
  ORG_TYPE_OPTIONS,
  STATE_OPTIONS,
  STEP1_FIELDS,
  STEP2_FIELDS,
  buildCompanyForm,
} from './company-add.schema';

@Component({
  selector: 'app-company-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SidebarComponent, HeaderComponent, FormFieldComponent],
  templateUrl: './company-add.component.html',
  styleUrl: './company-add.component.scss',
})
export class CompanyAddComponent {
  isEdit = false;
  currentStep: 1 | 2 = 1;
  readonly businessTypeOptions = BUSINESS_TYPE_OPTIONS;
  readonly orgTypeOptions = ORG_TYPE_OPTIONS;
  readonly stateOptions = STATE_OPTIONS;
  readonly form: FormGroup;
  /** Establishment date can't be in the future — bound to the date field's [maxDate]. */
  readonly today = new Date().toISOString().slice(0, 10);

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private notifCenter: NotificationCenterService,
  ) {
    this.form = buildCompanyForm(this.fb);
  }

  ngOnInit(): void {
    // Prefill from ?edit=1&... query params, mirroring the original "Edit" action from the company list.
    const params = this.route.snapshot.queryParamMap;
    if (params.get('edit') !== '1') return;

    this.isEdit = true;
    this.form.patchValue({
      gstin: params.get('gst') ?? '',
      pan: params.get('pan') ?? '',
      companyName: params.get('name') ?? '',
    });
  }

  get pageTitle(): string {
    return this.isEdit ? 'Edit company profile' : 'Create company profile';
  }

  get breadcrumbCurrent(): string {
    return this.isEdit ? '/ Edit company' : '/ Add company';
  }

  get nextButtonLabel(): string {
    if (this.currentStep === 1) return 'Next';
    return this.isEdit ? 'Save changes' : 'Create';
  }

  /** Marks only this step's controls touched/invalid-checked, so Step 2's still-empty
      required fields don't block moving past Step 1. */
  private stepIsValid(fields: string[]): boolean {
    let valid = true;
    for (const name of fields) {
      const control = this.form.controls[name];
      control.markAsTouched();
      if (control.invalid) valid = false;
    }
    return valid;
  }

  goNext(): void {
    if (!this.stepIsValid(STEP1_FIELDS)) return;
    this.currentStep = 2;
  }

  goBack(): void {
    if (this.currentStep === 2) {
      this.currentStep = 1;
      return;
    }
    this.router.navigate(['/company-view']);
  }

  submit(): void {
    if (this.currentStep === 1) {
      this.goNext();
      return;
    }
    if (!this.stepIsValid(STEP2_FIELDS)) return;

    if (!this.isEdit) {
      this.notifCenter.push({
        title: 'New Company Profile Request',
        message: 'A new company profile was submitted and is pending verification.',
        link: '/company-view',
      });
    }
    // API wiring comes later — for now, navigate on as the original prototype did.
    this.router.navigate(['/company-view']);
  }
}
