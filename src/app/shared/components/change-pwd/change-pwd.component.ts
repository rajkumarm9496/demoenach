import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UiOverlayService } from '../../services/ui-overlay.service';
import { buildChangePasswordForm } from './change-pwd.schema';
import { getErrorMessage } from '../../validators/validation-messages';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-change-pwd',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './change-pwd.component.html',
  styleUrl: './change-pwd.component.scss',
})
export class ChangePwdComponent {
  readonly form: FormGroup;

  oldPasswordVisible = false;
  newPasswordVisible = false;
  confirmPasswordVisible = false;

  constructor(private fb: FormBuilder, public overlay: UiOverlayService) {
    this.form = buildChangePasswordForm(this.fb);
  }

  close(): void {
    this.form.reset();
    this.oldPasswordVisible = this.newPasswordVisible = this.confirmPasswordVisible = false;
    this.overlay.closeChangePassword();
  }

  toggleVisibility(field: 'old' | 'new' | 'confirm'): void {
    if (field === 'old') this.oldPasswordVisible = !this.oldPasswordVisible;
    if (field === 'new') this.newPasswordVisible = !this.newPasswordVisible;
    if (field === 'confirm') this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  errorFor(control: AbstractControl | null): string | null {
    if (!control || !(control.touched || control.dirty)) return null;
    return getErrorMessage(control.errors);
  }

  sendOtp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // API wiring comes later.
    this.close();
  }
}
