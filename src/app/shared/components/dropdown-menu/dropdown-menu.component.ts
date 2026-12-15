import { Component, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableMenuItem } from '../table/table.types';

/**
 * Small "⋮" trigger + dropdown list of actions, used by <app-table> when
 * `showDropDown` is true instead of rendering every action as its own
 * inline icon button. Kept generic (label/action pairs) so any screen can
 * reuse it outside the table too.
 */
@Component({
  selector: 'app-dropdown-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown-menu.component.html',
  styleUrl: './dropdown-menu.component.scss',
})
export class DropdownMenuComponent {
  @Input() menuItems: TableMenuItem[] = [];
  @Output() actionSelected = new EventEmitter<string>();

  open = false;

  constructor(private hostRef: ElementRef<HTMLElement>) {}

  toggle(e: Event): void {
    e.stopPropagation();
    this.open = !this.open;
  }

  select(action: string): void {
    this.open = false;
    this.actionSelected.emit(action);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.open && !this.hostRef.nativeElement.contains(event.target as Node)) {
      this.open = false;
    }
  }
}
