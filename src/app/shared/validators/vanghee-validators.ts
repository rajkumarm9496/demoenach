import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Regex patterns for the identifiers used across the Vanghee forms.
 * Centralised here so every form (and future API layer) validates the
 * same way instead of re-typing patterns per page.
 */
export const PATTERNS = {
  pan: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
  gstin: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
  tan: /^[A-Z]{4}[0-9]{5}[A-Z]$/,
  ifsc: /^[A-Z]{4}0[A-Z0-9]{6}$/,
  mobile: /^[6-9][0-9]{9}$/,
  pincode: /^[1-9][0-9]{5}$/,
  accountNumber: /^[0-9]{9,18}$/,
} as const;

function patternValidator(pattern: RegExp, errorKey: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === undefined || value === '') return null; // let `required` own emptiness
    return pattern.test(String(value).trim()) ? null : { [errorKey]: true };
  };
}

export const VanghereValidators = {
  pan: () => patternValidator(PATTERNS.pan, 'pan'),
  gstin: () => patternValidator(PATTERNS.gstin, 'gstin'),
  tan: () => patternValidator(PATTERNS.tan, 'tan'),
  ifsc: () => patternValidator(PATTERNS.ifsc, 'ifsc'),
  mobile: () => patternValidator(PATTERNS.mobile, 'mobile'),
  pincode: () => patternValidator(PATTERNS.pincode, 'pincode'),
  accountNumber: () => patternValidator(PATTERNS.accountNumber, 'accountNumber'),

  /** Cross-field: a "confirm password" control must match a sibling control's value. */
  matches(otherControlName: string, errorKey = 'mismatch'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const parent = control.parent;
      if (!parent) return null;
      const other = parent.get(otherControlName);
      if (!other) return null;
      return control.value === other.value ? null : { [errorKey]: true };
    };
  },

  /**
   * Cross-field: a GSTIN's characters 3–12 are always the PAN of the same entity.
   * Attach to the GSTIN control; skips when either field is empty so `required`
   * and the individual `gstin`/`pan` pattern validators own those cases.
   */
  panEmbeddedInGstin(panControlName = 'pan'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const gstin = control.value;
      if (!gstin) return null;
      const pan = control.parent?.get(panControlName)?.value;
      if (!pan) return null;
      const panInsideGstin = String(gstin).toUpperCase().slice(2, 12);
      return panInsideGstin === String(pan).toUpperCase() ? null : { panNoMatch: true };
    };
  },
};
