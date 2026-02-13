function Logs() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-slate-700">
        Recent User Activity
      </h2>

      <table className="w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3">User</th>
            <th className="p-3">Activity</th>
            <th className="p-3">Time</th>
            <th className="p-3">Risk</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="p-3">employee01</td>
            <td className="p-3">Accessed confidential file</td>
            <td className="p-3">11:45 PM</td>
            <td className="p-3 text-red-600 font-semibold">High</td>
          </tr>
          <tr className="border-t">
            <td className="p-3">employee07</td>
            <td className="p-3">Multiple login attempts</td>
            <td className="p-3">10:12 PM</td>
            <td className="p-3 text-yellow-500 font-semibold">Medium</td>
          </tr>
          <tr className="border-t">
            <td className="p-3">employee12</td>
            <td className="p-3">Normal access</td>
            <td className="p-3">2:00 PM</td>
            <td className="p-3 text-green-600 font-semibold">Low</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Logs;
