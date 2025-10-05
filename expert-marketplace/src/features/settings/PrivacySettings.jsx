import React, { useState } from "react";
import Button from "../../shared/ui/Button";

function PrivacySettings() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Privacy Settings</h2>
      <div className="mb-4">
        <label className="font-semibold">Profile Visibility</label>
        <select value={visible ? "public" : "private"} onChange={(e) => setVisible(e.target.value === "public")}
          className="w-full px-3 py-2 border rounded mt-2">
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
      </div>
      <Button variant="accent" size="lg" className="w-full">Save Settings</Button>
    </div>
  );
}

export default PrivacySettings;
