import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';
import { TableComponent } from '../shared/components/table/table.component';
import { TableActionEvent } from '../shared/components/table/table.types';
import {
  ROLE_OPTIONS,
  buildEditUserForm,
  buildNewUserRowGroup,
  buildUserCreationForm,
  newUserRowsArray,
  permissionsForRole,
} from './user-creation.schema';
import { REGISTERED_USER_COLUMNS } from './user-creation.columns';
import { ConfirmationDialogComponent } from '../shared/components/confirmation-dialog/confirmation-dialog.component';

interface RegisteredUser {
  name: string;
  email: string;
  mobile: string;
  role: 'MAKER' | 'CHECKER';
  modules: string[];
}

@Component({
  selector: 'app-user-creation',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SidebarComponent,
    HeaderComponent,
    FormFieldComponent,
    TableComponent,
    ConfirmationDialogComponent,
  ],
  templateUrl: './user-creation.component.html',
  styleUrl: './user-creation.component.scss',
})
export class UserCreationComponent {
  readonly roleOptions = ROLE_OPTIONS;
  locationOptions = ['LOC002 - Bangalore', 'LOC003 - Chennai', 'LOC004 - Madurai', 'LOC007 - chennai', 'LOC008 - Chennai'];

  readonly form: FormGroup;
  readonly registeredColumns = REGISTERED_USER_COLUMNS;
  readonly registeredActions = ['EDIT', 'DELETE'];

  registeredUsers: RegisteredUser[] = [
    { name: 'Vasanth', email: 'vasanth@gmail.com', mobile: '8838873274', role: 'MAKER', modules: ['CREATE_MANDATE', 'CREATE_MANDATE_BULK'] },
    { name: 'RamanSangar', email: 'vasanthakumar.m@vanghee.com', mobile: '9444733944', role: 'MAKER', modules: ['AMEND', 'CREATE_MANDATE', 'PHYSICAL_MANDATE'] },
    { name: 'HariHaran', email: 'vasanthakumar.m@vanghee.com', mobile: '8610405055', role: 'CHECKER', modules: ['AMEND_MANDATE', 'CREATE_MANDATE', 'MANDATE_PRESENTATION_PREPARATION'] },
  ];

  editUserModalOpen = false;
  editUserForm: FormGroup;
  private editingUser: RegisteredUser | null = null;

  constructor(private fb: FormBuilder) {
    this.form = buildUserCreationForm(this.fb);
    this.editUserForm = buildEditUserForm(this.fb, { name: '', email: '', mobile: '', role: 'MAKER', modules: [] });
  }

  get newUserRows(): FormArray {
    return newUserRowsArray(this.form);
  }

  /** The permission checklist a row's multi-select should show, based on that row's Role. */
  permissionOptionsFor(role: string): { label: string; value: string }[] {
    return permissionsForRole(role);
  }

  addUserRow(): void {
    this.newUserRows.push(buildNewUserRowGroup(this.fb));
  }

  removeUserRow(i: number): void {
    if (this.newUserRows.length > 1) {
      this.newUserRows.removeAt(i);
    } else {
      this.newUserRows.at(0).reset({ role: 'MAKER' });
    }
  }

  cancelNewUsers(): void {
    while (this.newUserRows.length > 1) this.newUserRows.removeAt(1);
    this.newUserRows.at(0).reset({ role: 'MAKER' });
  }

  generateOtp(): void {
    if (this.newUserRows.invalid) {
      this.newUserRows.markAllAsTouched();
      return;
    }
    alert('OTP sent for confirmation.');
  }

  /** Single entry point for the Registered Users table's row actions. */
  onActionType(event: TableActionEvent): void {
    switch (event.action) {
      case 'EDIT':
        this.openEditUserModal(event.data);
        break;
      case 'DELETE':
        this.deleteRegisteredUser(event.data);
        break;
    }
  }

  openEditUserModal(user: RegisteredUser): void {
    this.editingUser = user;
    this.editUserForm = buildEditUserForm(this.fb, user);
    this.editUserModalOpen = true;
  }

  closeEditUserModal(): void {
    this.editUserModalOpen = false;
    this.editingUser = null;
  }

  saveEditUser(): void {
    if (this.editUserForm.invalid) {
      this.editUserForm.markAllAsTouched();
      return;
    }
    if (!this.editingUser) return;
    const { name, email, mobile, role, modules } = this.editUserForm.value;
    this.editingUser.name = name.trim();
    this.editingUser.email = email.trim();
    this.editingUser.mobile = mobile.trim();
    this.editingUser.role = role;
    this.editingUser.modules = Array.isArray(modules) ? modules : [];
    this.closeEditUserModal();
  }

  deleteConfirmOpen = false;
  private pendingDeleteUser: RegisteredUser | null = null;

  get deleteConfirmMessage(): string {
    return `Delete user "${this.pendingDeleteUser?.name ?? ''}"?`;
  }

  deleteRegisteredUser(user: RegisteredUser): void {
    this.pendingDeleteUser = user;
    this.deleteConfirmOpen = true;
  }

  onConfirmDeleteUser(): void {
    const user = this.pendingDeleteUser;
    if (!user) return;
    const idx = this.registeredUsers.indexOf(user);
    if (idx > -1) this.registeredUsers.splice(idx, 1);
    this.closeDeleteConfirm();
  }

  closeDeleteConfirm(): void {
    this.deleteConfirmOpen = false;
    this.pendingDeleteUser = null;
  }
}
