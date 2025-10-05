import React, { useState } from "react";
import SessionCard from "./components/SessionCard";

const tabs = ["Upcoming", "Past", "Cancelled"];

function MyBookings() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  // Mock bookings
  const bookings = [
    { status: "Upcoming", expert: "David Martinez", date: "2025-10-05", time: "14:00", service: "Strategy Session" },
    { status: "Past", expert: "Maria Lopez", date: "2025-09-20", time: "11:00", service: "Deep Dive" },
    { status: "Cancelled", expert: "James Lee", date: "2025-09-10", time: "16:00", service: "Follow-up", reason: "Client cancelled", refund: "Processed" },
  ];
  const filtered = bookings.filter((b) => b.status === activeTab);

  return (
    <div className="p-8">
      <div className="flex gap-4 mb-6">
        {tabs.map((tab) => (
          <button key={tab} className={`px-4 py-2 rounded font-semibold ${activeTab === tab ? "bg-vibrant-teal text-white" : "bg-gray-200 text-gray-700"}`} onClick={() => setActiveTab(tab)}>{tab}</button>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        {filtered.map((b, i) => (
          <SessionCard key={i} session={b} type={activeTab.toLowerCase()} />
        ))}
      </div>
    </div>
  );
}

export default MyBookings;
