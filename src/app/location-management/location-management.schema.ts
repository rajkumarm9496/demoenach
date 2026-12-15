import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/** Validation schema for the "add branch location" form. */
export function buildLocationForm(fb: FormBuilder): FormGroup {
  return fb.group({
    branchName: ['', [Validators.required, Validators.minLength(2)]],
  });
}
