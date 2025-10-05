import React from "react";

function ProfileCompleteness({ percent }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-8">
      <h4 className="font-bold mb-2">Profile Completeness</h4>
      <div className="w-full bg-gray-200 rounded h-4 mb-2">
        <div className="bg-vibrant-teal h-4 rounded" style={{ width: `${percent}%` }} />
      </div>
      <span className="text-gray-700">{percent}% complete</span>
    </div>
  );
}

export default ProfileCompleteness;
