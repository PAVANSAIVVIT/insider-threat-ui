import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import RiskCard from "../components/RiskCard";

import Logs from "./Logs";
import Alerts from "./Alerts";
import Explainability from "./Explainability";
import Reports from "./Reports";
import Settings from "./Settings";

function Dashboard() {
  // Controls active sidebar selection
  const [activePage, setActivePage] = useState("dashboard");

  // Decide which page to render
  const renderContent = () => {
    switch (activePage) {
      case "logs":
        return <Logs />;

      case "alerts":
        return <Alerts />;

      case "explain":
        return <Explainability />;

      case "reports":
        return <Reports />;

      case "settings":
        return <Settings />;

      default:
        return (
          <>
            <h1 className="text-2xl font-bold text-slate-800 mb-8">
              Security Overview
            </h1>

            {/* Dashboard Summary Tiles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <RiskCard title="Normal Users" value="124" color="green" />
              <RiskCard title="Suspicious Activity" value="9" color="yellow" />
              <RiskCard title="Threats Detected" value="3" color="red" />
            </div>

            {/* Default Logs Section */}
            <Logs />
          </>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar with active highlight */}
      <Sidebar
        setActivePage={setActivePage}
        activePage={activePage}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8 flex-1 overflow-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
