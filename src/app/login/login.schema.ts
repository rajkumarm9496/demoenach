import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VanghereValidators } from '../shared/validators/vanghee-validators';

/** Validation schema for the Login form. */
export function buildLoginForm(fb: FormBuilder): FormGroup {
  return fb.group({
    mobile: ['', [Validators.required, VanghereValidators.mobile()]],
    password: ['', [Validators.required]],
    captchaAnswer: ['', [Validators.required]],
    loginAsUser: [false],
  });
}
