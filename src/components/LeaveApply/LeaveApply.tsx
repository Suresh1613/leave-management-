import { useLeave } from "../../hooks/useLeave";
import { LEAVE_TYPES } from "../../services/leave.service";
import HalfDaySelector from "./HalfDaySelector";
import LeaveForm from "./LeaveForm";
import LeaveUploader from "./LeaveUploader";
import "./LeaveApply.css";
/** Feature container that connects the form UI to the leave-state hook. */
const LeaveApply = () => {
  const leave = useLeave();
  // Half-day choices only make sense for a single working date.
  const showHalfDaySelector = leave.workingDays === 1 && leave.fromDate?.isSame(leave.toDate, "day");
  const attachmentRequired = leave.leaveType === "Sick Leave (SL)" && leave.leaveDays > 1;
  const canSubmit = Boolean(leave.leaveType && leave.fromDate && leave.toDate) && !leave.uploading;
  return <section className="glass-panel application-panel"><h2>Leave application</h2><p className="text-small application-intro"></p><LeaveForm leaveType={leave.leaveType} leaveTypes={LEAVE_TYPES} fromDate={leave.fromDate} toDate={leave.toDate} minDate={leave.minDate} maxDate={leave.maxDate} dateDuration={leave.leaveDays} reason={leave.reason} errors={leave.errors} halfDaySelection={showHalfDaySelector ? <HalfDaySelector selectedDate={leave.fromDate} firstHalf={leave.firstHalf} secondHalf={leave.secondHalf} error={leave.errors.halfDay} onFirstHalfChange={leave.setFirstHalf} onSecondHalfChange={leave.setSecondHalf} /> : null} uploadSlot={<div className="field-group panel-card attachment-panel"><label>Attachment {attachmentRequired ? <span className="required">*</span> : "(Optional)"}</label><LeaveUploader selectedFile={leave.selectedFile} uploading={leave.uploading} uploadProgress={leave.uploadProgress} error={leave.uploadError || leave.errors.attachment} onFileSelect={leave.selectFile} onRemove={leave.removeFile} /></div>} onLeaveTypeChange={leave.setLeaveType} onFromDateChange={leave.setFromDate} onToDateChange={leave.setToDate} onReasonChange={leave.setReason} /><div className="action-row"><button type="button" className="glass-btn" onClick={leave.reset}>Reset</button><button type="button" className="glass-btn accent" onClick={leave.submit} disabled={!canSubmit}>Submit Application</button></div></section>;
};
export default LeaveApply;
