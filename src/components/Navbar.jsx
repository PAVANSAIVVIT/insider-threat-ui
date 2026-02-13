function Navbar() {
  return (
    <div className="bg-white shadow px-6 py-4 grid grid-cols-3 items-center">
      
      {/* Left section – Alerts badge */}
      <div className="text-sm text-left">
        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">
          3 Active Alerts
        </span>
      </div>

      {/* Center section – Project title */}
      <h1 className="text-center font-bold text-slate-700 text-lg tracking-wide">
        AI Insider Threat Detection System
      </h1>

      {/* Right section – Admin info */}
      <div className="text-sm text-gray-500 text-right">
        Admin | Secure Session
      </div>

    </div>
  );
}

export default Navbar;
