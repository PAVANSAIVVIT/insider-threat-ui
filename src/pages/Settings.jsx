function Settings() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-6 text-slate-700">
        System Settings
      </h2>

      {/* Security Settings */}
      <div className="mb-6">
        <h3 className="font-semibold text-slate-600 mb-2">
          Security Configuration
        </h3>

        <div className="space-y-3 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked />
            Enable Insider Threat Monitoring
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked />
            Enable AI-Based Anomaly Detection
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Enable Automated Alert Response
          </label>
        </div>
      </div>

      {/* Threshold Settings */}
      <div className="mb-6">
        <h3 className="font-semibold text-slate-600 mb-2">
          Risk Threshold Levels
        </h3>

        <div className="space-y-4 text-sm">
          <div>
            <label className="block mb-1">Suspicious Activity Threshold</label>
            <input
              type="range"
              min="1"
              max="10"
              defaultValue="5"
              className="w-full"
            />
          </div>

          <div>
            <label className="block mb-1">High Risk Threshold</label>
            <input
              type="range"
              min="1"
              max="10"
              defaultValue="8"
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button className="bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-900">
        Save Settings
      </button>
    </div>
  );
}

export default Settings;
