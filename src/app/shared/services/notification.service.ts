import { Injectable, signal } from '@angular/core';

export type NotificationKind = 'success' | 'error' | 'warning' | 'info';

export interface NotificationToast {
  id: number;
  kind: NotificationKind;
  message: string;
  /** Optional — if set, the toast renders as clickable and calls this instead of just auto-dismissing. */
  onClick?: () => void;
}

/**
 * Global toast/notification service. One <app-toast> is mounted once at the
 * app root (like the change-pwd/support-callback modals) and reads `toasts`
 * — pages call notificationService.success(...) instead of hand-rolling
 * their own toastVisible/toastMessage state and <div class="toast"> markup.
 *
 * Usage:
 *   constructor(private notify: NotificationService) {}
 *   this.notify.success('Location saved');
 *   this.notify.error('Could not save — try again');
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly toasts = signal<NotificationToast[]>([]);
  private nextId = 1;
  private readonly DEFAULT_DURATION_MS = 2400;

  success(message: string, opts?: { durationMs?: number; onClick?: () => void }): void {
    this.show('success', message, opts?.durationMs ?? this.DEFAULT_DURATION_MS, opts?.onClick);
  }

  error(message: string, opts?: { durationMs?: number; onClick?: () => void }): void {
    this.show('error', message, opts?.durationMs ?? this.DEFAULT_DURATION_MS, opts?.onClick);
  }

  warning(message: string, opts?: { durationMs?: number; onClick?: () => void }): void {
    this.show('warning', message, opts?.durationMs ?? this.DEFAULT_DURATION_MS, opts?.onClick);
  }

  info(message: string, opts?: { durationMs?: number; onClick?: () => void }): void {
    this.show('info', message, opts?.durationMs ?? this.DEFAULT_DURATION_MS, opts?.onClick);
  }

  dismiss(id: number): void {
    this.toasts.update(list => list.filter(t => t.id !== id));
  }

  private show(kind: NotificationKind, message: string, durationMs: number, onClick?: () => void): void {
    const id = this.nextId++;
    this.toasts.update(list => [...list, { id, kind, message, onClick }]);
    setTimeout(() => this.dismiss(id), durationMs);
  }
}
