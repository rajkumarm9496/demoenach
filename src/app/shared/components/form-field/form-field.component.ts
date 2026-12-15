import {
  Component,
  EventEmitter,
  HostBinding,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { getErrorMessage } from '../../validators/validation-messages';

export interface SelectOption {
  label: string;
  value: string;
}

export type FormFieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'tel'
  | 'date'
  | 'month'
  | 'number'
  | 'currency'
  | 'select'
  | 'multiselect'
  | 'textarea'
  | 'checkbox';

/**
 * Reusable, reactive-forms-aware field: label + input/select/textarea/checkbox +
 * validation error text, styled once to match the Vanghee design system.
 * Every form on the site should render its fields through this component
 * instead of hand-rolling `.field` markup per page.
 *
 * Basic usage:
 *   <app-form-field label="PAN no" [control]="form.controls.pan" required></app-form-field>
 *   <app-form-field label="Account type" type="select" [options]="acctTypeOptions" [control]="form.controls.acctType"></app-form-field>
 *
 * Checkbox:
 *   <app-form-field type="checkbox" message="I accept the Terms & Conditions" [control]="form.controls.acceptTerms"></app-form-field>
 *
 * Searchable / autocomplete select (type-to-filter, e.g. picking a merchant or a city):
 *   <app-form-field label="Merchant" type="select" searchable [options]="merchantOptions" [control]="form.controls.merchant"
 *                   (optionSelected)="onMerchantPicked($event)"></app-form-field>
 *
 * Currency input (comma-formatted on blur, plain number in the control):
 *   <app-form-field label="Amount" type="currency" [control]="form.controls.amount"></app-form-field>
 *
 * Read-only "view mode" (e.g. summary/review screens) instead of an editable input:
 *   <app-form-field label="Due amount" type="currency" [control]="form.controls.dueAmount" disableEdit dashedBorder></app-form-field>
 *
 * Fixed prefix inside the input (e.g. a country code):
 *   <app-form-field label="Mobile number" type="tel" prefix="+91" [control]="form.controls.mobile" maxLength="10" required></app-form-field>
 *
 * Password with a show/hide toggle:
 *   <app-form-field label="Password" type="password" passwordToggle [control]="form.controls.password" required></app-form-field>
 *
 * Search-inside-field action (e.g. "search PAN"), with its own loading state:
 *   <app-form-field label="PAN no" [control]="form.controls.pan" searchAction [searchLoading]="isSearching"
 *                   (searchClicked)="lookupPan()"></app-form-field>
 *
 * Multi-select (opens a popup checklist, control value is a string[]):
 *   <app-form-field label="Permissions" type="multiselect" [options]="permissionOptions"
 *                   [control]="form.controls.permissions" placeholder="Select permissions"></app-form-field>
 *
 * Inline warning flag next to the field:
 *   <app-form-field label="Amount" [control]="form.controls.amount" [warning]="isOverLimit" warnMessage="Exceeds the sanctioned limit"></app-form-field>
 */
@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
})
export class FormFieldComponent implements OnInit, OnChanges, OnDestroy {
  @Input({ required: true }) control!: FormControl;
  @Input() label = '';
  @Input() type: FormFieldType = 'text';
  @Input() placeholder = '';
  /** Accepts either plain strings or {label, value} pairs. */
  @Input() options: Array<string | SelectOption> = [];
  /** For type="select" only: renders a type-to-filter autocomplete instead of a native <select>. */
  @Input() searchable = false;
  @Input() required = false;
  /** Span the full width of the enclosing .field-grid. */
  @Input() full = false;
  @Input() readonly = false;
  /** Renders a static formatted value instead of an editable control — for review/summary screens. */
  @Input() disableEdit = false;
  /** Pairs with disableEdit: draws a dashed placeholder box instead of a solid one. */
  @Input() dashedBorder = false;
  @Input() hint = '';
  /** Checkbox-only label text; falls back to `label` if not set. */
  @Input() message = '';
  @Input() uppercase = false;
  @Input() maxLength?: number;
  @Input() minLength?: number;
  /** For type="date" / type="month" only. */
  @Input() minDate?: string;
  @Input() maxDate?: string;
  /** Shows a small warning flag with a tooltip next to the field, independent of validation state. */
  @Input() warning = false;
  @Input() warnMessage = '';
  /** Shows a search icon (or spinner, via searchLoading) inside the field, e.g. for a "fetch details" lookup. */
  @Input() searchAction = false;
  @Input() searchLoading = false;
  /** Force-shows a generic invalid message regardless of touched/dirty state. */
  @Input() showErrorOnInvalid = false;
  /** Fixed, non-editable prefix rendered inside the field, e.g. "+91" for a mobile number. */
  @Input() prefix = '';
  /** For type="password" only: shows an eye icon that toggles plain-text visibility. */
  @Input() passwordToggle = false;

  /** Emits when the user picks an option from a searchable select. */
  @Output() optionSelected = new EventEmitter<SelectOption>();
  /** Emits when the search icon inside the field is clicked. */
  @Output() searchClicked = new EventEmitter<void>();

  searchText = '';
  showDropdown = false;
  displayValue = '';
  /** Whether a password field is currently showing plain text. */
  revealed = false;
  /** For type="multiselect" only: whether the popup checklist is open. */
  multiSelectOpen = false;

  private valueSub?: Subscription;

  /** Host binding, not just the inner div's class — grid-column only takes
      effect on the element that is itself the .field-grid's direct child. */
  @HostBinding('style.grid-column')
  get hostGridColumn(): string | null {
    return this.full ? '1 / -1' : null;
  }

  ngOnInit(): void {
    if (this.searchable) {
      this.syncSearchTextFromControl();
      this.valueSub = this.control?.valueChanges.subscribe(() => this.syncSearchTextFromControl());
    }
    if (this.type === 'currency') {
      this.formatCurrencyDisplay();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Options often arrive asynchronously (loaded from an API) after the control
    // already has a value — resync the visible label once that happens.
    if (changes['options'] && !changes['options'].firstChange && this.searchable) {
      this.syncSearchTextFromControl();
    }
  }

  ngOnDestroy(): void {
    this.valueSub?.unsubscribe();
  }

  get normalizedOptions(): SelectOption[] {
    return this.options.map(o => (typeof o === 'string' ? { label: o, value: o } : o));
  }

  /** The actual <input> type to render — swaps 'password' for 'text' while revealed. */
  get inputType(): string {
    return this.type === 'password' && this.passwordToggle && this.revealed ? 'text' : this.type;
  }

  togglePasswordVisibility(): void {
    this.revealed = !this.revealed;
  }

  get filteredOptions(): SelectOption[] {
    const q = this.searchText.trim().toLowerCase();
    if (!q) return this.normalizedOptions;
    return this.normalizedOptions.filter(o => o.label.toLowerCase().includes(q));
  }

  get errorMessage(): string | null {
    if (!this.control) return null;
    if (!this.showErrorOnInvalid && !(this.control.touched || this.control.dirty)) return null;
    if (!this.control.invalid) return null;

    if (this.type === 'checkbox' && this.control.errors?.['required']) {
      return `Please accept ${this.message || this.label || 'this'}`;
    }
    return getErrorMessage(this.control.errors) ?? 'Invalid value';
  }

  // ---- Searchable select ----

  private syncSearchTextFromControl(): void {
    const match = this.normalizedOptions.find(o => o.value === this.control?.value);
    this.searchText = match ? match.label : (this.control?.value ?? '');
  }

  onSearchInput(value: string): void {
    this.searchText = value;
    this.showDropdown = true;
    // Clear the underlying selection once the visible text no longer matches a known
    // option, so an abandoned search doesn't silently keep the old value selected.
    const stillMatches = this.normalizedOptions.some(o => o.label === value);
    if (!stillMatches) this.control?.setValue('');
  }

  selectOption(opt: SelectOption): void {
    this.control?.setValue(opt.value);
    this.control?.markAsTouched();
    this.searchText = opt.label;
    this.showDropdown = false;
    this.optionSelected.emit(opt);
  }

  hideDropdown(): void {
    // Delay so a (mousedown) on a dropdown option fires before blur closes the list.
    setTimeout(() => (this.showDropdown = false), 150);
  }

  // ---- Currency ----

  onCurrencyFocus(): void {
    // Show the plain number (no commas) while editing so the cursor doesn't jump around.
    const val = this.control?.value;
    this.displayValue = val === null || val === undefined || val === '' ? '' : String(val);
  }

  onCurrencyInput(raw: string): void {
    const cleaned = raw.replace(/[^0-9.]/g, '');
    this.displayValue = cleaned;
    this.control?.setValue(cleaned === '' ? null : Number(cleaned));
  }

  onCurrencyBlur(): void {
    this.control?.markAsTouched();
    this.formatCurrencyDisplay();
  }

  private formatCurrencyDisplay(): void {
    const val = this.control?.value;
    this.displayValue =
      val === null || val === undefined || val === ''
        ? ''
        : Number(val).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  // ---- Search action ----

  onSearchIconClick(): void {
    if (this.searchLoading) return;
    this.searchClicked.emit();
  }

  // ---- Multi-select ----

  openMultiSelect(): void {
    this.multiSelectOpen = true;
    this.control?.markAsTouched();
  }

  closeMultiSelect(): void {
    this.multiSelectOpen = false;
  }

  isOptionSelected(value: string): boolean {
    const selected = this.control?.value;
    return Array.isArray(selected) && selected.includes(value);
  }

  toggleOption(value: string): void {
    const current: string[] = Array.isArray(this.control?.value) ? [...this.control.value] : [];
    const idx = current.indexOf(value);
    if (idx > -1) current.splice(idx, 1);
    else current.push(value);
    this.control?.setValue(current);
    this.control?.markAsTouched();
  }

  /** Compact summary for the closed box — full labels for 1–2 picks, a count beyond that,
      so a long permission list never forces the field's grid column to stretch. */
  get multiSelectSummary(): string {
    const selected: string[] = Array.isArray(this.control?.value) ? this.control.value : [];
    if (!selected.length) return '';
    if (selected.length <= 2) {
      return selected.map(v => this.normalizedOptions.find(o => o.value === v)?.label ?? v).join(', ');
    }
    return `${selected.length} selected`;
  }
}
