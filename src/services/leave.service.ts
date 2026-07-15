import type { Dayjs } from "dayjs";
import type { LeaveBalanceItem, LeaveFormErrors, LeaveType } from "../types/leave";

/** Leave domain rules and static display data, kept outside React components. */
export const MAX_LEAVE_DAYS = 30;
export const MAX_REASON_LENGTH = 500;

export const LEAVE_TYPES: LeaveType[] = [
  "Causal Leave (CL)",
  "Sick Leave (SL)",
  "Restricted Holiday (RH)",
  "Loss of Pay (LOP)",
];

export const LEAVE_BALANCES: LeaveBalanceItem[] = [
  { type: "CL", balance: 1 },
  { type: "SL", balance: 0.5 },
  { type: "RH", balance: 1 },
];

/** Sunday (0) and Saturday (6) do not count as leave days. */
const isWeekend = (date: Dayjs) => date.day() === 0 || date.day() === 6;

/** Counts weekdays in an inclusive date range. Invalid or reverse ranges return zero. */
export const countWorkingDays = (fromDate: Dayjs | null, toDate: Dayjs | null) => {
  if (!fromDate || !toDate || toDate.isBefore(fromDate, "day")) return 0;

  let days = 0;
  for (let date = fromDate; date.isSame(toDate, "day") || date.isBefore(toDate, "day"); date = date.add(1, "day")) {
    if (!isWeekend(date)) days += 1;
  }
  return days;
};

/** Values needed to validate a pending application before it is submitted. */
interface ValidationInput {
  leaveType: LeaveType | "";
  fromDate: Dayjs | null;
  toDate: Dayjs | null;
  minDate: Dayjs;
  workingDays: number;
  leaveDays: number;
  firstHalf: boolean;
  secondHalf: boolean;
  reason: string;
  selectedFile: File | null;
}

/** Returns field-level errors; an empty object means the application is valid. */
export const validateLeaveApplication = ({
  leaveType,
  fromDate,
  toDate,
  minDate,
  workingDays,
  leaveDays,
  firstHalf,
  secondHalf,
  reason,
  selectedFile,
}: ValidationInput): LeaveFormErrors => {
  const errors: LeaveFormErrors = {};

  if (!leaveType) errors.leaveType = "Please select a leave type.";
  if (!fromDate) errors.fromDate = "From Date is required.";
  if (!toDate) errors.toDate = "To Date is required.";
  if (fromDate?.isBefore(minDate, "day")) errors.fromDate = "Leave can only be applied up to 7 days in the past.";
  if (fromDate && toDate && toDate.isBefore(fromDate, "day")) errors.toDate = "To Date cannot be before From Date.";
  if (fromDate && toDate && workingDays <= 0) errors.toDate = "Selected dates contain no working days.";
  if (workingDays > MAX_LEAVE_DAYS) errors.toDate = `Maximum leave allowed is ${MAX_LEAVE_DAYS} days.`;
  if (workingDays === 1 && !firstHalf && !secondHalf) errors.halfDay = "Select at least one half.";
  if (reason.length > MAX_REASON_LENGTH) errors.reason = `Maximum ${MAX_REASON_LENGTH} characters allowed.`;
  if (leaveType === "Sick Leave (SL)" && leaveDays > 1 && !selectedFile) {
    errors.attachment = "An attachment is required for Sick Leave longer than one day.";
  }
  return errors;
};
