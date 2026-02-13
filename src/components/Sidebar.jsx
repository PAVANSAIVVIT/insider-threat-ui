function Sidebar({ setActivePage, activePage }) {
  const menuClass = (page) =>
    `cursor-pointer px-3 py-2 rounded transition ${
      activePage === page
        ? "bg-slate-700 text-white"
        : "hover:bg-slate-800 text-gray-300"
    }`;

  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-6">
      
      {/* Title */}
      <h2
        className="text-xl font-bold mb-8 tracking-wide cursor-pointer"
        onClick={() => setActivePage("dashboard")}
      >
        CyberSec Panel
      </h2>

      {/* Menu */}
      <ul className="space-y-2 text-sm">
        <li
          className={menuClass("dashboard")}
          onClick={() => setActivePage("dashboard")}
        >
          Dashboard
        </li>

        <li
          className={menuClass("logs")}
          onClick={() => setActivePage("logs")}
        >
          Activity Logs
        </li>

        <li
          className={menuClass("alerts")}
          onClick={() => setActivePage("alerts")}
        >
          Threat Alerts
        </li>

        <li
          className={menuClass("explain")}
          onClick={() => setActivePage("explain")}
        >
          AI Explainability
        </li>

        <li
          className={menuClass("reports")}
          onClick={() => setActivePage("reports")}
        >
          Reports
        </li>

        <li
          className={menuClass("settings")}
          onClick={() => setActivePage("settings")}
        >
          Settings
        </li>
      </ul>

      <div className="mt-12 text-xs text-gray-400">
        © 2026 Insider Threat System
      </div>
    </div>
  );
}

export default Sidebar;
