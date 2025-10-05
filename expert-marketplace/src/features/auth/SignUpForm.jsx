import React, { useState } from "react";
import Button from "../../shared/ui/Button";

function SignUpForm({ onSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !confirm) {
      setError("All fields required.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    if (onSignUp) onSignUp({ email, password });
  };

  return (
    <form className="max-w-md mx-auto p-8 bg-white rounded-lg shadow" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mb-4 px-3 py-2 border rounded" required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mb-4 px-3 py-2 border rounded" required />
      <input type="password" placeholder="Confirm Password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full mb-4 px-3 py-2 border rounded" required />
      {error && <div className="text-red-500 mb-4 text-sm">{error}</div>}
      <Button variant="accent" size="lg" type="submit" className="w-full">Sign Up</Button>
    </form>
  );
}

export default SignUpForm;
