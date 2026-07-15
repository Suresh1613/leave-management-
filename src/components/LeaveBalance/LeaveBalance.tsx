import { LEAVE_BALANCES } from "../../services/leave.service";
import "./LeaveBalance.css";

/** Read-only summary of the employee's currently available leave balances. */
const LeaveBalance = () => (
  <section className="glass-panel balance-panel">
    <h2>Leave balance</h2>
    <div className="stack">
      {LEAVE_BALANCES.map(({ type, balance }) => <div key={type} className="pill"><span>{type}</span><strong>{balance}</strong></div>)}
    </div>
  </section>
);

export default LeaveBalance;
