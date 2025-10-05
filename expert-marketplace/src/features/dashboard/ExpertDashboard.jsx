import React from "react";
import StatCard from "./components/StatCard";
import SessionCard from "./components/SessionCard";
import ProfileCompleteness from "./components/ProfileCompleteness";
import NotificationCenter from "./components/NotificationCenter";
import EarningsChart from "./components/EarningsChart";
import Button from "../../shared/ui/Button";

function ExpertDashboard() {
  // Mock data
  const expert = { name: "David Martinez", reliabilityScore: 94 };
  const earnings = { total: "$8,200", month: "$1,200", pending: "$400", nextPayout: "2025-10-10" };
  const stats = [
    { label: "Sessions This Week", value: 5 },
    { label: "Response Rate", value: "97%" },
    { label: "Completion Rate", value: "98%" },
    { label: "Average Rating", value: "4.9" },
  ];
  const upcoming = [
    { expert: "Client A", date: "2025-10-05", time: "14:00", service: "Strategy Session" },
    { expert: "Client B", date: "2025-10-06", time: "11:00", service: "Deep Dive" },
    { expert: "Client C", date: "2025-10-07", time: "16:00", service: "Follow-up" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-deep-navy text-white flex flex-col py-8 px-4">
        <nav className="flex flex-col gap-4">
          <a href="#" className="font-bold">Overview</a>
          <a href="#">My Bookings</a>
          <a href="#">Availability</a>
          <a href="#">Earnings</a>
          <a href="#">Profile</a>
          <a href="#">Performance</a>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-8">
        <h1 className="text-2xl font-bold mb-4">Welcome, {expert.name}</h1>
        {/* Earnings summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <StatCard label="Total Earnings" value={earnings.total} />
          <StatCard label="This Month" value={earnings.month} />
          <StatCard label="Pending" value={earnings.pending} />
          <StatCard label="Next Payout" value={earnings.nextPayout} />
        </div>
        {/* Reliability Score */}
        <div className="mb-8">
          <span className="font-bold">Reliability Score:</span>
          <span className="ml-2 text-vibrant-teal font-bold text-xl">{expert.reliabilityScore}/100</span>
          <span className="ml-2 text-green-500">↑</span>
        </div>
        {/* Upcoming bookings */}
        <h2 className="text-xl font-bold mb-4">Upcoming Bookings</h2>
        <div className="flex flex-col gap-4 mb-8">
          {upcoming.map((s, i) => <SessionCard key={i} session={s} type="upcoming" />)}
        </div>
        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
        </div>
        {/* Profile completeness */}
        <ProfileCompleteness percent={85} />
        {/* Notifications */}
        <NotificationCenter notifications={[{ text: "New booking received!" }, { text: "Profile updated." }]} />
        {/* Earnings chart */}
        <EarningsChart />
        {/* Quick actions */}
        <div className="flex gap-4 mt-8">
          <Button variant="primary" size="lg">Manage Availability</Button>
          <Button variant="secondary" size="lg">View Earnings</Button>
        </div>
      </main>
    </div>
  );
}

export default ExpertDashboard;
