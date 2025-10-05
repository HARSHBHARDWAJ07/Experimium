import React, { useState } from "react";
import Button from "../../shared/ui/Button";

function NotificationSettings() {
  const [emailPref, setEmailPref] = useState(true);
  const [smsPref, setSmsPref] = useState(false);

  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Notification Settings</h2>
      <div className="mb-4">
        <label className="font-semibold">Email Notifications</label>
        <input type="checkbox" checked={emailPref} onChange={() => setEmailPref((v) => !v)} className="ml-2" />
      </div>
      <div className="mb-4">
        <label className="font-semibold">SMS Notifications</label>
        <input type="checkbox" checked={smsPref} onChange={() => setSmsPref((v) => !v)} className="ml-2" />
      </div>
      <Button variant="accent" size="lg" className="w-full">Save Preferences</Button>
    </div>
  );
}

export default NotificationSettings;
