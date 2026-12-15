import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VanghereValidators } from '../shared/validators/vanghee-validators';

/** Validation schema for the E-Mandate registration form. */
export function buildMandateForm(fb: FormBuilder): FormGroup {
  return fb.group({
    // Customer details
    sponsorBank: ['00228130010601 — YES Bank', [Validators.required]],
    utilityCode: ['NACH00000000065952', [Validators.required]],
    customerName: ['', [Validators.required]],
    acctHolderName: ['', [Validators.required]],
    acctNo: ['', [Validators.required, VanghereValidators.accountNumber()]],
    ifsc: ['', [Validators.required, VanghereValidators.ifsc()]],
    pan: ['', [VanghereValidators.pan()]],
    acctType: ['Savings', [Validators.required]],
    mobile: ['', [Validators.required, VanghereValidators.mobile()]],
    email: ['', [Validators.email]],
    referenceNo: [{ value: 'NACH1788255451831', disabled: true }],
    applicationNo: ['', [Validators.required]],

    // NACH request details
    categoryType: ['U099 — Others', [Validators.required]],
    sequenceType: ['Recurring', [Validators.required]],
    debitType: ['Maximum amount', [Validators.required]],
    collectionDate: ['2026-09-02', [Validators.required]],
    lastCollectionDate: ['2026-09-03', [Validators.required]],
    location: ['', [Validators.required]],
    minAmount: ['', [Validators.required]],
    maxAmount: ['', [Validators.required]],
    frequency: ['Monthly', [Validators.required]],
    merchantType: ['', [Validators.required]],
    notifySms: [true],
    notifyEmail: [false],
  });
}

export const ACCT_TYPE_OPTIONS = ['Savings', 'Current'];
export const SEQUENCE_TYPE_OPTIONS = ['Recurring', 'One-time'];
export const DEBIT_TYPE_OPTIONS = ['Maximum amount', 'Fixed amount'];
export const FREQUENCY_OPTIONS = ['Monthly', 'Weekly', 'Quarterly'];
