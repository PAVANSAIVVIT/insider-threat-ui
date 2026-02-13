function Reports() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-slate-700">
        Reports
      </h2>

      <button className="bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-900">
        Generate Security Report
      </button>

      <p className="text-sm text-gray-500 mt-3">
        Reports include detected threats, user behavior, and AI insights.
      </p>
    </div>
  );
}

export default Reports;
