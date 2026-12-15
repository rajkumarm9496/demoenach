import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VanghereValidators } from '../../validators/vanghee-validators';

/** Validation schema for the Change Password modal. */
export function buildChangePasswordForm(fb: FormBuilder): FormGroup {
  return fb.group({
    oldPassword: ['', [Validators.required]],
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required, VanghereValidators.matches('newPassword')]],
  });
}
