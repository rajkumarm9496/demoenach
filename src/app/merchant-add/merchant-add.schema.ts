import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VanghereValidators } from '../shared/validators/vanghee-validators';

export interface MerchantFormValue {
  merchantType: string;
  utilityCode: string;
  name: string;
  contactName: string;
  email: string;
  sponsorBankCode: string;
  sponsorName: string;
  sponsorAcNo: string;
  sponsorIfsc: string;
  remarks: string;
}

/** Validation schema for the merchant create/edit form. */
export function buildMerchantForm(fb: FormBuilder): FormGroup {
  return fb.group({
    merchantType: ['', [Validators.required]],
    utilityCode: [''],
    name: ['', [Validators.required, Validators.minLength(3)]],
    contactName: [''],
    email: ['', [Validators.email]],
    sponsorBankCode: ['', [Validators.required]],
    sponsorName: ['', [Validators.required]],
    sponsorAcNo: ['', [Validators.required, VanghereValidators.accountNumber()]],
    sponsorIfsc: ['', [Validators.required, VanghereValidators.ifsc()]],
    remarks: [''],
  });
}

export const MERCHANT_TYPE_OPTIONS = ['U099 — Utility', 'T001 — Trading'];
