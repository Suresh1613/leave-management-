import type { Dayjs } from "dayjs";
import "./HalfDaySelector.css";

/** Props for choosing first and/or second half of a single working day. */
interface HalfDaySelectorProps { selectedDate: Dayjs | null; firstHalf: boolean; secondHalf: boolean; error?: string; onFirstHalfChange: (checked: boolean) => void; onSecondHalfChange: (checked: boolean) => void; }

/** Appears only for one-day leave, allowing the employee to request half a day. */
const HalfDaySelector = ({ selectedDate, firstHalf, secondHalf, error, onFirstHalfChange, onSecondHalfChange }: HalfDaySelectorProps) => (
  <section className="half-day-panel" aria-label="Half day selection">
    <div className="half-day-table" role="group" aria-label="Leave day schedule">
      <div className="half-day-table-header"><span>Date</span><span>First Half</span><span>Second Half</span><span>Day Type</span></div>
      <div className="half-day-table-row">
        <time dateTime={selectedDate?.format("YYYY-MM-DD")}>{selectedDate?.format("DD/MMM/YYYY")}</time>
        <label className="half-day-toggle"><span className="sr-only">First Half</span><input type="checkbox" checked={firstHalf} onChange={(event) => onFirstHalfChange(event.target.checked)} /></label>
        <label className="half-day-toggle"><span className="sr-only">Second Half</span><input type="checkbox" checked={secondHalf} onChange={(event) => onSecondHalfChange(event.target.checked)} /></label>
        <span className="day-type">Working</span>
      </div>
    </div>
    {!firstHalf && !secondHalf && <div className="status warning">Please select at least one half.</div>}
    {error && <div className="status error">{error}</div>}
  </section>
);
export default HalfDaySelector;
