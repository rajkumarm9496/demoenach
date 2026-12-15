import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VanghereValidators } from '../../validators/vanghee-validators';

export const ISSUE_OPTIONS = [
  'Login issue',
  'Mandate registration issue',
  'Payment / transaction issue',
  'Report / dashboard issue',
  'Others',
];

/** Validation schema for the "Create a service request" modal. */
export function buildSupportRequestForm(fb: FormBuilder): FormGroup {
  return fb.group({
    issue: ['', [Validators.required]],
    feedback: ['', [Validators.required, Validators.minLength(10)]],
    mobileNumber: ['9789949018', [Validators.required, VanghereValidators.mobile()]],
  });
}
