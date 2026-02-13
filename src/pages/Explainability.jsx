function Explainability() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-slate-700">
        AI Decision Explanation
      </h2>

      <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
        <li>Login occurred outside working hours</li>
        <li>High file access frequency in short duration</li>
        <li>Accessed confidential resources repeatedly</li>
      </ul>

      <p className="mt-4 text-sm text-gray-500">
        These features contributed to a <b>High Risk</b> classification.
      </p>
    </div>
  );
}

export default Explainability;
