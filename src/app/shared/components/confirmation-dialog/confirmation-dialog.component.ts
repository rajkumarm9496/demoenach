import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalComponent } from '../modal/modal.component';
import { ButtonComponent } from '../button/button.component';

/**
 * Replaces native `confirm()` calls with a modal that matches the rest of
 * the app instead of the browser's default dialog. Composed from
 * <app-modal> + <app-button> — proves those two are reusable, not just
 * declared reusable.
 *
 * Usage (component owns the open flag and the pending "what am I confirming" state):
 *   <app-confirmation-dialog
 *     [open]="confirmOpen"
 *     title="Delete user"
 *     [message]="'Delete user \"' + (pendingUser?.name ?? '') + '\"?'"
 *     danger
 *     (confirmed)="doDelete()"
 *     (cancelled)="confirmOpen = false">
 *   </app-confirmation-dialog>
 */
@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule, ModalComponent, ButtonComponent],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss',
})
export class ConfirmationDialogComponent {
  @Input() open = false;
  @Input() title = 'Are you sure?';
  @Input() message = '';
  @Input() confirmLabel = 'Confirm';
  @Input() cancelLabel = 'Cancel';
  /** Danger mode swaps the confirm button to the red/danger variant (deletions, blocking, etc.). */
  @Input() danger = false;
  @Input() loading = false;

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
