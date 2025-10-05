import React from "react";
import StatCard from "./components/StatCard";
import SessionCard from "./components/SessionCard";
import Button from "../../shared/ui/Button";

function SeekerDashboard() {
  // Mock data
  const user = { name: "Alex" };
  const nextSession = {
    expert: "David Martinez",
    date: "2025-10-05",
    time: "14:00",
    service: "60-Minute Strategy Session",
  };
  const stats = [
    { label: "Sessions Completed", value: 12, trend: "+2" },
    { label: "Favorite Experts", value: 4 },
    { label: "Total Investment", value: "$3,200" },
    { label: "Success Rate", value: "98%" },
  ];
  const recommended = [
    { name: "Maria Lopez", specialty: "Sales Strategy" },
    { name: "James Lee", specialty: "Product Development" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-deep-navy text-white flex flex-col py-8 px-4">
        <nav className="flex flex-col gap-4">
          <a href="#" className="font-bold">Overview</a>
          <a href="#">My Bookings</a>
          <a href="#">Saved Experts</a>
          <a href="#">Payment History</a>
          <a href="#">Settings</a>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-8">
        <h1 className="text-2xl font-bold mb-4">Welcome back, {user.name}. Your next session with {nextSession.expert} is in 2 days.</h1>
        {/* Next session card */}
        <SessionCard session={nextSession} type="upcoming" />
        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-8">
          {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
        </div>
        {/* Upcoming sessions */}
        <h2 className="text-xl font-bold mb-4">Upcoming Sessions</h2>
        <div className="flex flex-col gap-4 mb-8">
          {[nextSession, nextSession, nextSession, nextSession, nextSession].map((s, i) => <SessionCard key={i} session={s} type="upcoming" />)}
        </div>
        {/* Recommended experts */}
        <h2 className="text-xl font-bold mb-4">Recommended Experts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {recommended.map((e) => (
            <div key={e.name} className="bg-white rounded-lg shadow p-4 flex flex-col gap-2">
              <span className="font-bold text-deep-navy">{e.name}</span>
              <span className="text-gray-600">{e.specialty}</span>
              <Button variant="accent" size="sm">View Profile</Button>
            </div>
          ))}
        </div>
        {/* Quick actions */}
        <div className="flex gap-4">
          <Button variant="primary" size="lg">Book New Session</Button>
          <Button variant="secondary" size="lg">Browse Experts</Button>
        </div>
      </main>
    </div>
  );
}

export default SeekerDashboard;
