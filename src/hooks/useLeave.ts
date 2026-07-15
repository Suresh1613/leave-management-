import { useCallback, useEffect, useMemo, useState } from "react";
import dayjs, { type Dayjs } from "dayjs";
import { countWorkingDays, validateLeaveApplication } from "../services/leave.service";
import { simulateUpload, validateAttachment } from "../services/upload.service";
import type { LeaveFormErrors, LeaveType } from "../types/leave";

/**
 * Owns all leave-form state and exposes UI-safe actions.
 * Components stay presentational while validation and calculations live here.
 */
export const useLeave = () => {
  // Refresh at midnight so a tab left open overnight always uses today's limits.
  const [today, setToday] = useState(() => dayjs().startOf("day"));

  useEffect(() => {
    const millisecondsUntilTomorrow = dayjs().add(1, "day").startOf("day").diff(dayjs()) + 100;
    const timer = window.setTimeout(() => setToday(dayjs().startOf("day")), millisecondsUntilTomorrow);
    return () => window.clearTimeout(timer);
  }, [today]);

  const minDate = useMemo(() => today.subtract(7, "day"), [today]);
  const maxDate = useMemo(() => today.add(1, "year"), [today]);
  const [leaveType, setLeaveType] = useState<LeaveType | "">("");
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [reason, setReason] = useState("");
  const [firstHalf, setFirstHalf] = useState(true);
  const [secondHalf, setSecondHalf] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [errors, setErrors] = useState<LeaveFormErrors>({});

  // Derived values update automatically when dates or half-day choices change.
  const workingDays = useMemo(() => countWorkingDays(fromDate, toDate), [fromDate, toDate]);
  const leaveDays = useMemo(() => {
    const isSingleWorkingDay = workingDays === 1 && fromDate?.isSame(toDate, "day");
    return isSingleWorkingDay && firstHalf !== secondHalf ? 0.5 : workingDays;
  }, [firstHalf, fromDate, secondHalf, toDate, workingDays]);

  /** Removes only errors relevant to a field that the user has just updated. */
  const clearErrors = useCallback((...keys: Array<keyof LeaveFormErrors>) => {
    setErrors((current) => {
      const next = { ...current };
      keys.forEach((key) => delete next[key]);
      return next;
    });
  }, []);

  /** Restores the form to its initial state. */
  const reset = useCallback(() => {
    setLeaveType(""); setFromDate(null); setToDate(null); setReason("");
    setFirstHalf(true); setSecondHalf(true); setSelectedFile(null); setUploading(false);
    setUploadProgress(0); setUploadError(""); setErrors({});
  }, []);

  /** Validates a file before showing simulated upload progress. */
  const selectFile = useCallback(async (file: File) => {
    const fileError = validateAttachment(file);
    if (fileError) { setUploadError(fileError); return; }
    clearErrors("attachment");
    setUploadError(""); setSelectedFile(null); setUploading(true); setUploadProgress(0);
    await simulateUpload(setUploadProgress);
    setSelectedFile(file); setUploading(false);
  }, [clearErrors]);

  const removeFile = useCallback(() => {
    setSelectedFile(null); setUploadProgress(0); setUploadError("");
  }, []);

  /** Validates the complete form; successful submissions reset the local form. */
  const submit = useCallback(() => {
    const validationErrors = validateLeaveApplication({ leaveType, fromDate, toDate, minDate, workingDays, leaveDays, firstHalf, secondHalf, reason, selectedFile });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return false;
    window.alert(`Leave applied successfully for ${leaveDays} ${leaveDays === 1 ? "day" : "days"}.`);
    reset();
    return true;
  }, [firstHalf, fromDate, leaveDays, leaveType, minDate, reason, reset, secondHalf, selectedFile, toDate, workingDays]);

  return { minDate, maxDate, leaveType, fromDate, toDate, reason, firstHalf, secondHalf, selectedFile, uploading, uploadProgress, uploadError, errors, workingDays, leaveDays, setLeaveType: (value: LeaveType) => { setLeaveType(value); clearErrors("leaveType", "attachment"); }, setFromDate: (value: Dayjs | null) => { setFromDate(value); clearErrors("fromDate", "toDate", "halfDay"); }, setToDate: (value: Dayjs | null) => { setToDate(value); clearErrors("toDate", "halfDay"); }, setReason: (value: string) => { setReason(value); clearErrors("reason"); }, setFirstHalf: (value: boolean) => { setFirstHalf(value); clearErrors("halfDay"); }, setSecondHalf: (value: boolean) => { setSecondHalf(value); clearErrors("halfDay"); }, selectFile, removeFile, reset, submit };
};
