import React from "react";

function StatCard({ label, value, trend }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center">
      <span className="font-bold text-xl text-deep-navy">{value}</span>
      <span className="text-gray-600 text-sm">{label}</span>
      {trend && <span className="text-green-500 text-xs mt-1">{trend}</span>}
    </div>
  );
}

export default StatCard;
