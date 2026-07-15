interface LeaveDurationProps { days: number; }
import "./LeaveDuration.css";

/** Displays the calculated number of leave days without owning calculation logic. */
const LeaveDuration = ({ days }: LeaveDurationProps) => (
  <div className="metric-card" aria-live="polite">
    <span className="text-small">Date Duration</span>
    <span className="duration-value"><strong>{days}</strong><span> Days</span></span>
  </div>
);

export default LeaveDuration;
