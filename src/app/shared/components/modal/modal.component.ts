import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ModalSize = 'sm' | 'md' | 'lg';

const MAX_WIDTH: Record<ModalSize, string> = {
  sm: '380px',
  md: '480px',
  lg: '640px',
};

/**
 * Generic modal shell — backdrop, centred card, close button, optional
 * title. Every bespoke `.modal-overlay`/`.modal-card` pair scattered across
 * the app (change-pwd, support-callback, the various edit/view dialogs)
 * follows this exact same visual shape; new modals should compose this
 * instead of re-declaring that CSS.
 *
 * Body content goes through the default slot; an optional footer (usually
 * a row of <app-button>s) goes through the `modal-footer` slot.
 *
 * Usage:
 *   <app-modal [open]="isOpen" title="Company details" (closed)="isOpen = false">
 *     ...body...
 *     <div modal-footer>
 *       <app-button variant="ghost" (clicked)="isOpen = false">Close</app-button>
 *     </div>
 *   </app-modal>
 */
@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class ModalComponent {
  @Input() open = false;
  @Input() title = '';
  @Input() size: ModalSize = 'md';
  /** Set false for dialogs where an accidental backdrop click shouldn't dismiss (e.g. mid-submit). */
  @Input() closeOnBackdrop = true;

  @Output() closed = new EventEmitter<void>();

  get maxWidth(): string {
    return MAX_WIDTH[this.size];
  }

  onBackdropClick(event: MouseEvent, backdrop: HTMLElement): void {
    if (this.closeOnBackdrop && event.target === backdrop) {
      this.closed.emit();
    }
  }

  close(): void {
    this.closed.emit();
  }
}
