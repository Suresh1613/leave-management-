import { useState } from "react";
import LeaveApply from "./components/LeaveApply/LeaveApply";
import LeaveBalance from "./components/LeaveBalance/LeaveBalance";
import Sidebar from "./components/layout/sidebar";
import SpotlightNav from "./components/layout/SpotlightNav";
import MainLayout from "./layouts/MainLayout";

/** Root composition and navigation selection for the leave-management workspace. */
function App() {
  const [activeSection, setActiveSection] = useState("apply-leave");

  return (
    <MainLayout>
      <div className="app-layout">
        <Sidebar activeId={activeSection} onSelect={setActiveSection} />
        <div className="app-content">
          <SpotlightNav activeId={activeSection} onSelect={setActiveSection} />
          <div className="page-grid"><LeaveBalance /><LeaveApply /></div>
        </div>
      </div>
    </MainLayout>
  );
}

export default App;
