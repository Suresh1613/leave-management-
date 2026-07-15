import type { ReactNode } from "react";
import type { Dayjs } from "dayjs";
import DateField from "../Common/DateField";
import LiquidSelect from "../Common/LiquidSelect";
import type { LeaveFormErrors, LeaveType } from "../../types/leave";
import LeaveDuration from "./LeaveDuration";
import "./LeaveForm.css";
/** Controlled values and events used to render the leave application form. */
interface LeaveFormProps { leaveType: LeaveType | ""; leaveTypes: LeaveType[]; fromDate: Dayjs | null; toDate: Dayjs | null; minDate: Dayjs; maxDate: Dayjs; dateDuration: number; reason: string; errors: LeaveFormErrors; halfDaySelection?: ReactNode; uploadSlot?: ReactNode; onLeaveTypeChange: (value: LeaveType) => void; onFromDateChange: (value: Dayjs | null) => void; onToDateChange: (value: Dayjs | null) => void; onReasonChange: (value: string) => void; }
/** Form layout only; state, validation, and side effects are delegated to its parent. */
const LeaveForm = ({ leaveType, leaveTypes, fromDate, toDate, minDate, maxDate, dateDuration, reason, errors, halfDaySelection, uploadSlot, onLeaveTypeChange, onFromDateChange, onToDateChange, onReasonChange }: LeaveFormProps) => {
  // The end date cannot precede either the chosen start date or the global minimum.
  const toDateMin = fromDate?.isAfter(minDate, "day") ? fromDate : minDate;
  return <div className="form-grid"><div className="form-row"><div className="field-group"><label htmlFor="leave-type">Leave Type <span className="required">*</span></label><LiquidSelect id="leave-type" value={leaveType} options={leaveTypes} placeholder="Select leave type" onChange={onLeaveTypeChange} />{errors.leaveType && <p className="status error">{errors.leaveType}</p>}</div><div className="field-group"><label htmlFor="from-date">From Date <span className="required">*</span></label><DateField key={fromDate?.valueOf() ?? "from-empty"} id="from-date" value={fromDate} minDate={minDate} maxDate={maxDate} onChange={onFromDateChange} />{errors.fromDate && <p className="status error">{errors.fromDate}</p>}</div><div className="field-group"><label htmlFor="to-date">To Date <span className="required">*</span></label><DateField key={toDate?.valueOf() ?? "to-empty"} id="to-date" value={toDate} minDate={toDateMin} maxDate={maxDate} onChange={onToDateChange} />{errors.toDate && <p className="status error">{errors.toDate}</p>}</div><LeaveDuration days={dateDuration} /></div>{halfDaySelection}<div className="form-row split-2"><div className="field-group panel-card reason-panel"><label htmlFor="reason">Reason for Leave</label><textarea id="reason" rows={3} placeholder="Type the reason for your leave... (optional)" value={reason} maxLength={500} onChange={(event) => onReasonChange(event.target.value)} /><span className="text-small reason-count">{reason.length}/500</span>{errors.reason && <p className="status error">{errors.reason}</p>}</div>{uploadSlot}</div></div>;
};
export default LeaveForm;
