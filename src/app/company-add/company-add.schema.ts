import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VanghereValidators } from '../shared/validators/vanghee-validators';

export interface CompanyFormValue {
  gstin: string;
  pan: string;
  tan: string;
  companyName: string;
  businessType: string;
  orgType: string;
  lineOfBusiness: string;
  establishmentYear: string;
  email: string;
  mobile: string;
  websiteUrl: string;
  flatNo: string;
  premise: string;
  street: string;
  area: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  missedCall: boolean;
}

/** Step 1 controls — validated before advancing to Step 2. */
export const STEP1_FIELDS = [
  'gstin', 'pan', 'tan', 'companyName', 'businessType', 'orgType', 'lineOfBusiness', 'establishmentYear',
];

/** Step 2 controls — validated on final Create/Save. */
export const STEP2_FIELDS = [
  'email', 'mobile', 'websiteUrl', 'flatNo', 'premise', 'street', 'area', 'city', 'state', 'country', 'pincode',
];

/** Validation schema for the company create/edit form (2-step wizard). */
export function buildCompanyForm(fb: FormBuilder): FormGroup {
  const form = fb.group({
    // Step 1 — Company details
    gstin: ['', [VanghereValidators.gstin(), VanghereValidators.panEmbeddedInGstin('pan')]],
    pan: ['', [Validators.required, VanghereValidators.pan()]],
    tan: ['', [VanghereValidators.tan()]],
    companyName: ['', [Validators.required, Validators.minLength(3)]],
    businessType: ['', [Validators.required]],
    orgType: ['', [Validators.required]],
    lineOfBusiness: ['', [Validators.required]],
    establishmentYear: ['', [Validators.required]],

    // Step 2 — Contact & address details
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, VanghereValidators.mobile()]],
    websiteUrl: [''],
    flatNo: ['', [Validators.required]],
    premise: ['', [Validators.required]],
    street: ['', [Validators.required]],
    area: ['', [Validators.required]],
    city: ['', [Validators.required]],
    state: ['', [Validators.required]],
    country: [{ value: 'India', disabled: true }, [Validators.required]],
    pincode: ['', [Validators.required, VanghereValidators.pincode()]],
    missedCall: [false],
  });

  // GSTIN embeds the PAN (chars 3–12) — re-check the GSTIN's cross-field validator
  // whenever PAN changes, since Angular won't do this automatically on a sibling edit.
  form.controls['pan'].valueChanges.subscribe(() =>
    form.controls['gstin'].updateValueAndValidity({ onlySelf: true }),
  );

  return form;
}

export const BUSINESS_TYPE_OPTIONS = ['Proprietorship', 'Partnership', 'Private limited', 'Public limited', 'LLP'];
export const ORG_TYPE_OPTIONS = ['Private limited', 'Public limited', 'Proprietorship', 'Partnership', 'Trust', 'Society'];

export const STATE_OPTIONS = [
  'Andhra Pradesh', 'Bihar', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
];
