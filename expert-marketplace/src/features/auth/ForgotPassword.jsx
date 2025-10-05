import React, { useState } from "react";
import Button from "../../shared/ui/Button";

function ForgotPassword({ onReset }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setMessage("Password reset link sent to your email.");
    if (onReset) onReset(email);
  };

  return (
    <form className="max-w-md mx-auto p-8 bg-white rounded-lg shadow" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mb-4 px-3 py-2 border rounded" required />
      <Button variant="accent" size="lg" type="submit" className="w-full">Send Reset Link</Button>
      {message && <div className="text-green-500 mt-4 text-sm">{message}</div>}
    </form>
  );
}

export default ForgotPassword;
