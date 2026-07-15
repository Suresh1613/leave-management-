import dayjs, { type Dayjs } from "dayjs";
import { useEffect, useRef, useState } from "react";

/** Reusable native date input that converts browser strings to Dayjs values. */
interface DateFieldProps {
  id: string;
  value: Dayjs | null;
  minDate: Dayjs;
  maxDate: Dayjs;
  onChange: (value: Dayjs | null) => void;
}

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatDateInput = (rawValue: string) => {
  const digits = rawValue.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
};

/** Keeps date formatting and allowed range handling consistent across the form. */
const DateField = ({ id, value, minDate, maxDate, onChange }: DateFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(value ?? minDate);
  const [inputValue, setInputValue] = useState(value?.format("DD-MM-YYYY") ?? "");
  const [inputError, setInputError] = useState("");
  const pickerRef = useRef<HTMLDivElement>(null);
  const monthStart = visibleMonth.startOf("month");
  const firstDay = monthStart.startOf("week");
  const calendarDays = Array.from({ length: 42 }, (_, index) => firstDay.add(index, "day"));

  useEffect(() => {
    const closeOnOutsidePress = (event: MouseEvent) => {
      if (!pickerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsidePress);
    return () => document.removeEventListener("mousedown", closeOnOutsidePress);
  }, []);

  const chooseDate = (date: Dayjs) => {
    onChange(date);
    setVisibleMonth(date);
    setInputValue(date.format("DD-MM-YYYY"));
    setInputError("");
    setIsOpen(false);
  };

  const handleInputChange = (rawValue: string) => {
    const formattedValue = formatDateInput(rawValue);
    setInputValue(formattedValue);
    setInputError("");
    const digits = formattedValue.replace(/\D/g, "");

    if (!digits) {
      onChange(null);
      return;
    }

    if (digits.length !== 8) return;
    const [day, month, year] = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)];
    const parsedDate = dayjs(`${year}-${month}-${day}`);
    const isValidDate = parsedDate.isValid() && parsedDate.format("DDMMYYYY") === digits;

    if (!isValidDate) {
      setInputError("Enter a valid date in DD-MM-YYYY format.");
    } else if (parsedDate.isBefore(minDate, "day") || parsedDate.isAfter(maxDate, "day")) {
      setInputError(`Choose a date from ${minDate.format("DD-MM-YYYY")} to ${maxDate.format("DD-MM-YYYY")}.`);
    } else {
      onChange(parsedDate);
      setVisibleMonth(parsedDate);
    }
  };

  return (
    <div ref={pickerRef} className="date-input-shell">
      <div className="date-input-control">
        <input id={id} type="text" inputMode="numeric" autoComplete="off" value={inputValue} placeholder="DD-MM-YYYY" maxLength={10} aria-haspopup="dialog" aria-expanded={isOpen} aria-invalid={Boolean(inputError)} aria-describedby={inputError ? `${id}-error` : undefined} onChange={(event) => handleInputChange(event.target.value)} onBlur={() => { if (inputValue && inputValue.replace(/\D/g, "").length !== 8) setInputError("Complete the date as DD-MM-YYYY."); }} onKeyDown={(event) => { if (event.key === "Escape") setIsOpen(false); }} />
        <button type="button" className="date-picker-button" aria-label={`Choose ${id.replace("-", " ")}`} onClick={() => setIsOpen((open) => !open)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4M17 3v4M3 10h18" /></svg>
        </button>
      </div>
      {isOpen && (
        <div className="liquid-calendar" role="dialog" aria-label="Choose a date">
          <div className="calendar-toolbar">
            <button type="button" className="calendar-nav" aria-label="Previous month" onClick={() => setVisibleMonth((month) => month.subtract(1, "month"))}>‹</button>
            <strong>{visibleMonth.format("MMMM YYYY")}</strong>
            <button type="button" className="calendar-nav" aria-label="Next month" onClick={() => setVisibleMonth((month) => month.add(1, "month"))}>›</button>
          </div>
          <div className="calendar-weekdays">{weekdays.map((day) => <span key={day}>{day}</span>)}</div>
          <div className="calendar-days">
            {calendarDays.map((date) => {
              const isDisabled = date.isBefore(minDate, "day") || date.isAfter(maxDate, "day");
              const classes = ["calendar-day", !date.isSame(visibleMonth, "month") && "outside", (date.day() === 0 || date.day() === 6) && "weekend", date.isSame(value, "day") && "selected", date.isSame(dayjs(), "day") && "today"].filter(Boolean).join(" ");
              return <button key={date.format("YYYY-MM-DD")} type="button" className={classes} disabled={isDisabled} aria-label={date.format("D MMMM YYYY")} onClick={() => chooseDate(date)}>{date.date()}</button>;
            })}
          </div>
          <div className="calendar-footer"><button type="button" onClick={() => { onChange(null); setInputValue(""); setInputError(""); setIsOpen(false); }}>Clear</button><button type="button" onClick={() => { const today = dayjs(); if (!today.isBefore(minDate, "day") && !today.isAfter(maxDate, "day")) chooseDate(today); else setVisibleMonth(today); }}>Today</button></div>
        </div>
      )}
      {inputError && <p id={`${id}-error`} className="date-input-error" role="alert">{inputError}</p>}
    </div>
  );
};

export default DateField;
