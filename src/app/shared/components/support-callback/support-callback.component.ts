import { Component, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UiOverlayService } from '../../services/ui-overlay.service';
import { ISSUE_OPTIONS, buildSupportRequestForm } from './support-callback.schema';
import { getErrorMessage } from '../../validators/validation-messages';

@Component({
  selector: 'app-support-callback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './support-callback.component.html',
  styleUrl: './support-callback.component.scss',
})
export class SupportCallbackComponent {
  readonly issueOptions = ISSUE_OPTIONS;
  readonly form: FormGroup;
  issueMenuOpen = false;

  constructor(private fb: FormBuilder, public overlay: UiOverlayService, private hostRef: ElementRef<HTMLElement>) {
    this.form = buildSupportRequestForm(this.fb);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.issueMenuOpen && !this.hostRef.nativeElement.contains(event.target as Node)) {
      this.issueMenuOpen = false;
    }
  }

  close(): void {
    this.overlay.closeServiceRequest();
    this.issueMenuOpen = false;
  }

  toggleIssueMenu(e: Event): void {
    e.stopPropagation();
    this.issueMenuOpen = !this.issueMenuOpen;
  }

  selectIssue(issue: string): void {
    this.form.controls['issue'].setValue(issue);
    this.form.controls['issue'].markAsTouched();
    this.issueMenuOpen = false;
  }

  errorFor(control: AbstractControl | null): string | null {
    if (!control || !(control.touched || control.dirty)) return null;
    return getErrorMessage(control.errors);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // API wiring comes later.
    this.form.reset({ mobileNumber: '9789949018' });
    this.close();
  }
}
