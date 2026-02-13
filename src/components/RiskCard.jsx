function RiskCard({ title, value, color }) {
  const styles = {
    green: "bg-green-100 text-green-800",
    yellow: "bg-yellow-100 text-yellow-800",
    red: "bg-red-100 text-red-800",
  };

  return (
    <div
      className={`
        ${styles[color]}
        p-10
        rounded-2xl
        shadow-lg
        min-h-[160px]
        flex
        flex-col
        justify-center
      `}
    >
      <h3 className="text-lg font-semibold tracking-wide">
        {title}
      </h3>

      <p className="text-5xl font-bold mt-3">
        {value}
      </p>
    </div>
  );
}

export default RiskCard;
