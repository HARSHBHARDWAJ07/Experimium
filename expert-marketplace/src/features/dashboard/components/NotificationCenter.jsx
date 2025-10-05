import React from "react";

function NotificationCenter({ notifications }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-8">
      <h4 className="font-bold mb-2">Notifications</h4>
      <ul className="list-disc list-inside text-gray-700">
        {notifications.map((n, i) => <li key={i}>{n.text}</li>)}
      </ul>
    </div>
  );
}

export default NotificationCenter;
