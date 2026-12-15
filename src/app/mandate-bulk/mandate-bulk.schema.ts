import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/** Validation schema for the "edit mandate row" modal within Bulk E-Mandate. */
export function buildEditBulkRowForm(fb: FormBuilder): FormGroup {
  return fb.group({
    collection: ['', [Validators.required]],
    maxAmount: ['', [Validators.required]],
    endDate: ['', [Validators.required]],
  });
}

/** Validation schema for the "select location & merchant before upload" modal. */
export function buildUploadForm(fb: FormBuilder): FormGroup {
  return fb.group({
    location: ['', [Validators.required]],
    merchant: ['', [Validators.required]],
  });
}

export const LOCATION_OPTIONS = ['Chennai', 'Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Kolkata'];
export const MERCHANT_OPTIONS = ['THILLAIS ANALYTICAL SOLUTIONS PVT LTD', 'HDFC BANK', 'YES BANK'];
