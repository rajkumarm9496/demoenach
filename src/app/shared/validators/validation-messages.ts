import { ValidationErrors } from '@angular/forms';

/**
 * Maps a Validators/VanghereValidators error key to a human-readable message.
 * <app-form-field> uses this so every form gets consistent wording without
 * each page having to write its own error strings.
 */
const MESSAGES: Record<string, (err: any) => string> = {
  required: () => 'This field is required',
  email: () => 'Enter a valid email address',
  pan: () => 'Enter a valid PAN (e.g. ABCDE1234F)',
  gstin: () => 'Enter a valid 15-character GSTIN',
  tan: () => 'Enter a valid TAN (e.g. ABCD12345E)',
  ifsc: () => 'Enter a valid IFSC code (e.g. YESB0000001)',
  mobile: () => 'Enter a valid 10-digit mobile number',
  pincode: () => 'Enter a valid 6-digit pincode',
  accountNumber: () => 'Enter a valid account number',
  mismatch: () => 'Does not match',
  minlength: (err) => `Must be at least ${err.requiredLength} characters`,
  maxlength: (err) => `Must be at most ${err.requiredLength} characters`,
  min: (err) => `Must be at least ${err.min}`,
  max: (err) => `Must be at most ${err.max}`,
  pattern: () => 'Invalid format',
  panNoMatch: () => 'PAN No did not match with GSTIN',
  negative: () => 'Negative values are not allowed',
};

export function getErrorMessage(errors: ValidationErrors | null | undefined): string | null {
  if (!errors) return null;
  const key = Object.keys(errors)[0];
  if (!key) return null;
  const fn = MESSAGES[key];
  return fn ? fn(errors[key]) : 'Invalid value';
}
