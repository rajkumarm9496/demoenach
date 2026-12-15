import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FormFieldComponent } from '../shared/components/form-field/form-field.component';

@Component({
  selector: 'app-setup-vanghee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SidebarComponent, HeaderComponent, FormFieldComponent],
  templateUrl: './setup-vanghee.component.html',
  styleUrl: './setup-vanghee.component.scss',
})
export class SetupVangheeComponent {
  /** Read-only — rendered through <app-form-field disableEdit>, so a plain (disabled) FormControl is enough. */
  readonly groupIdControl = new FormControl({ value: 'GRP-0001-2026', disabled: true });
  readonly roleControl = new FormControl({ value: 'Administrator', disabled: true });

  /** Prompts for the company ID to link before the Group ID / Role view is usable. */
  readonly companyIdControl = new FormControl('', [Validators.required]);
  setupModalOpen = true;

  closeSetupModal(): void {
    this.setupModalOpen = false;
  }

  submitSetup(): void {
    if (this.companyIdControl.invalid) {
      this.companyIdControl.markAsTouched();
      return;
    }
    // API wiring (linking the company ID to a Group ID) comes later.
    this.setupModalOpen = false;
  }
}
