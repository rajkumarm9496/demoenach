import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';
import { buildLoginForm } from './login.schema';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormFieldComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  readonly form: FormGroup;

  captchaA = 0;
  captchaB = 0;

  loginError = '';
  forgotOpen = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = buildLoginForm(this.fb);
    this.rollCaptcha();
  }

  get captchaLabel(): string {
    return `${this.captchaA} + ${this.captchaB} = ?`;
  }

  get forgotMobileDisplay(): string {
    const v = (this.form.value.mobile as string)?.trim();
    return v || 'your registered mobile number';
  }

  rollCaptcha(): void {
    this.captchaA = Math.floor(Math.random() * 9) + 1;
    this.captchaB = Math.floor(Math.random() * 9) + 1;
    this.form.get('captchaAnswer')?.reset('');
  }

  submit(): void {
    this.loginError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const expectedAnswer = this.captchaA + this.captchaB;
    const givenAnswer = Number(this.form.value.captchaAnswer);
    if (givenAnswer !== expectedAnswer) {
      this.loginError = 'Incorrect answer to the security check. Please try again.';
      this.rollCaptcha();
      return;
    }

    const { mobile, password } = this.form.value;
    const success = this.auth.login(mobile, password);

    if (success) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.loginError = 'Invalid mobile number or password.';
    this.form.get('password')?.reset('');
    this.rollCaptcha();
  }

  openForgotPassword(): void {
    this.forgotOpen = true;
  }

  closeForgotPassword(): void {
    this.forgotOpen = false;
  }
}
