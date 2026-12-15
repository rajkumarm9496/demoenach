import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type IconButtonTone = 'default' | 'primary' | 'danger' | 'success' | 'warning';
export type IconButtonSize = 'sm' | 'md' | 'lg';

/**
 * Small square icon-only button — replaces the `.icon-btn` CSS that was
 * duplicated across the header, tables, and several list pages for
 * edit/delete/view/download/search actions. The icon itself is projected
 * via content (an inline <svg>), since icons vary per use.
 *
 * Usage:
 *   <app-icon-button ariaLabel="Edit" tone="default" (clicked)="edit(row)">
 *     <svg ...></svg>
 *   </app-icon-button>
 */
@Component({
  selector: 'app-icon-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './icon-button.component.html',
  styleUrl: './icon-button.component.scss',
})
export class IconButtonComponent {
  @Input({ required: true }) ariaLabel!: string;
  @Input() tone: IconButtonTone = 'default';
  @Input() size: IconButtonSize = 'md';
  @Input() disabled = false;
  @Input() loading = false;
  /** Filled/solid background instead of the default outlined look. */
  @Input() solid = false;

  @Output() clicked = new EventEmitter<MouseEvent>();

  onClick(event: MouseEvent): void {
    if (this.disabled || this.loading) return;
    this.clicked.emit(event);
  }
}
