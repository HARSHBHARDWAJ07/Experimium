import React, { useState } from "react";
import Button from "../../shared/ui/Button";

function ProfileSettings() {
  const [avatar, setAvatar] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatar(file);
  };

  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
      <div className="mb-4">
        <label className="font-semibold">Avatar</label>
        <input type="file" accept="image/*" onChange={handleAvatarChange} className="w-full mt-2" />
        {avatar && <img src={URL.createObjectURL(avatar)} alt="Avatar" className="w-24 h-24 rounded-full mt-2" />}
      </div>
      <div className="mb-4">
        <label className="font-semibold">Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border rounded mt-2" />
      </div>
      <div className="mb-4">
        <label className="font-semibold">Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border rounded mt-2" />
      </div>
      <Button variant="accent" size="lg" className="w-full">Save Changes</Button>
    </div>
  );
}

export default ProfileSettings;
