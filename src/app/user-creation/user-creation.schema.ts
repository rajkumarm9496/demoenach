import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VanghereValidators } from '../shared/validators/vanghee-validators';

export const ROLE_OPTIONS = ['MAKER', 'CHECKER'];

/** Permissions a Maker is allowed to be given. */
export const MAKER_PERMISSIONS = [
  { label: 'Revoke', value: 'REVOKE' },
  { label: 'Suspend', value: 'SUSPEND' },
  { label: 'Mandate Presentation', value: 'MANDATE_PRESENTATION' },
  { label: 'Create Mandate', value: 'CREATE_MANDATE' },
  { label: 'Create Mandate Bulk', value: 'CREATE_MANDATE_BULK' },
  { label: 'Physical Mandate', value: 'PHYSICAL_MANDATE' },
  { label: 'Esign Mandate', value: 'ESIGN_MANDATE' },
  { label: 'Amend', value: 'AMEND' },
  { label: 'Cancel', value: 'CANCEL' },
];

/** Permissions a Checker is allowed to be given. */
export const CHECKER_PERMISSIONS = [
  { label: 'Create Mandate', value: 'CREATE_MANDATE' },
  { label: 'Create Mandate Bulk', value: 'CREATE_MANDATE_BULK' },
  { label: 'Physical Mandate', value: 'PHYSICAL_MANDATE' },
  { label: 'Esign Mandate', value: 'ESIGN_MANDATE' },
  { label: 'Mandate Presentation Preparation', value: 'MANDATE_PRESENTATION_PREPARATION' },
  { label: 'Amend Mandate', value: 'AMEND_MANDATE' },
];

/** The permission checklist a row's multi-select should show, based on its Role. */
export function permissionsForRole(role: string): { label: string; value: string }[] {
  return role === 'CHECKER' ? CHECKER_PERMISSIONS : MAKER_PERMISSIONS;
}

/** One row of the "new user" creation grid. */
export function buildNewUserRowGroup(fb: FormBuilder): FormGroup {
  const group = fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, VanghereValidators.mobile()]],
    role: ['MAKER', [Validators.required]],
    permissions: [[] as string[]],
  });

  // Switching Maker <-> Checker changes the valid permission set — drop any
  // selected permission that doesn't exist for the newly chosen role.
  group.controls['role'].valueChanges.subscribe((role: string) => {
    const validValues = new Set(permissionsForRole(role).map(p => p.value));
    const current: string[] = group.controls['permissions'].value || [];
    const filtered = current.filter(v => validValues.has(v));
    if (filtered.length !== current.length) {
      group.controls['permissions'].setValue(filtered);
    }
  });

  return group;
}

/** Top-level schema for the User Creation page: location select + a FormArray of new-user rows. */
export function buildUserCreationForm(fb: FormBuilder): FormGroup {
  return fb.group({
    location: ['', [Validators.required]],
    rows: fb.array([buildNewUserRowGroup(fb)]),
  });
}

export function newUserRowsArray(form: FormGroup): FormArray {
  return form.get('rows') as FormArray;
}

/** Inline-edit form for an existing registered user row. */
export function buildEditUserForm(
  fb: FormBuilder,
  user: { name: string; email: string; mobile: string; role: string; modules: string[] },
): FormGroup {
  const group = fb.group({
    name: [user.name, [Validators.required]],
    email: [user.email, [Validators.required, Validators.email]],
    mobile: [user.mobile, [Validators.required, VanghereValidators.mobile()]],
    role: [user.role, [Validators.required]],
    modules: [[...user.modules] as string[]],
  });

  group.controls['role'].valueChanges.subscribe((role: string) => {
    const validValues = new Set(permissionsForRole(role).map(p => p.value));
    const current: string[] = group.controls['modules'].value || [];
    const filtered = current.filter(v => validValues.has(v));
    if (filtered.length !== current.length) {
      group.controls['modules'].setValue(filtered);
    }
  });

  return group;
}
