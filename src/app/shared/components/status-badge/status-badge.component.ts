import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { resolveStatusTone, StatusTone } from '../../utils/status-tone';

/**
 * Small rounded status/badge pill — the same visual the table renders for
 * its "status" columns, extracted so any page can use it standalone (e.g.
 * a detail page, a card, mandate-dashboard's row badges).
 *
 * Usage:
 *   <app-status-badge status="ACTIVE"></app-status-badge>
 *   <app-status-badge status="FAILED" label="Payment failed"></app-status-badge>
 *   <app-status-badge tone="warning" label="Awaiting approval"></app-status-badge>
 */
@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  /** Raw status value used to auto-resolve tone (ACTIVE, FAILED, PENDING, ...) when `tone` isn't set explicitly. */
  @Input() status = '';
  /** Text shown in the pill; defaults to `status` if not provided. */
  @Input() label = '';
  /** Explicit tone override — skips the word-based auto-resolution. */
  @Input() tone?: StatusTone;
  @Input() showDot = true;

  get resolvedTone(): StatusTone {
    return this.tone ?? resolveStatusTone(this.status);
  }

  get displayLabel(): string {
    return this.label || this.status;
  }
}
