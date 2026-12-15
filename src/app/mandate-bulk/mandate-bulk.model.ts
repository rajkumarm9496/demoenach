export interface BulkRow {
  name: string; email: string; mobile: string;
  mandateType: string; sequence: string;
  accNo: string; custIfsc: string; bank: string; accType: string; pan: string;
  credIfsc: string; credName: string; credAcc: string;
  collection: string; maxAmount: string; debitType: string;
  frequency: string; startDate: string; endDate: string; skip: string;
  catCode: string; catDesc: string; utilityCode: string;
  sref: string; appNo: string;
  submitted?: boolean;
}
