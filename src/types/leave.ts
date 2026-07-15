/** All leave categories that can be selected in the application form. */
export type LeaveType =
  | "Causal Leave (CL)"
  | "Sick Leave (SL)"
  | "Restricted Holiday (RH)"
  | "Loss of Pay (LOP)";

/** Optional validation messages keyed by the form field they belong to. */
export type LeaveFormErrors = Partial<Record<"leaveType" | "fromDate" | "toDate" | "halfDay" | "reason" | "attachment", string>>;

/** A compact item displayed in the leave-balance panel. */
export interface LeaveBalanceItem {
  type: "CL" | "SL" | "RH" | "LOP";
  balance: number;
}

/** Shape to send to an API when leave applications are persisted. */
export interface LeaveApplication {
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  duration: number;
  reason: string;
  attachment?: File;
}
