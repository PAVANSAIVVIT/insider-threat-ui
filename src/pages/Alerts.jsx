function Alerts() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-slate-700">
        Threat Alerts
      </h2>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-red-100 text-red-800">
          <p className="font-semibold">High Risk Detected</p>
          <p className="text-sm">
            Employee01 accessed sensitive files at unusual hours.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-yellow-100 text-yellow-800">
          <p className="font-semibold">Suspicious Behavior</p>
          <p className="text-sm">
            Employee07 attempted multiple logins.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Alerts;
