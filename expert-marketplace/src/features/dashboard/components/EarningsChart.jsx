import React from "react";

function EarningsChart() {
  // Placeholder for chart
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-8">
      <h4 className="font-bold mb-2">Earnings Chart</h4>
      <div className="h-32 flex items-center justify-center text-gray-400">[Chart Placeholder]</div>
      <div className="flex justify-between mt-2">
        <span>Total: $8,200</span>
        <span>This Month: $1,200</span>
        <span>Pending: $400</span>
        <span>Available: $1,000</span>
      </div>
      <div className="mt-2 text-sm text-gray-500">Transaction history, payout settings, and tax info coming soon.</div>
    </div>
  );
}

export default EarningsChart;
