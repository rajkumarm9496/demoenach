import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Single reusable button for every action across the app — replaces the
 * `.btn/.btn-primary/.btn-ghost/.btn-outline` CSS that was previously
 * copy-pasted into nearly every page's own stylesheet.
 *
 * Usage:
 *   <app-button label="Save" variant="primary" [loading]="isSaving" (clicked)="save()"></app-button>
 *   <app-button variant="ghost" (clicked)="cancel()">Cancel</app-button>
 *   <app-button variant="outline" size="sm"><svg ...></svg> Download</app-button>
 */
@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  @Input() label = '';
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() fullWidth = false;
  /** Accessible name when the button is icon-only (no visible label). */
  @Input() ariaLabel = '';

  @Output() clicked = new EventEmitter<MouseEvent>();

  onClick(event: MouseEvent): void {
    if (this.disabled || this.loading) return;
    this.clicked.emit(event);
  }
}
