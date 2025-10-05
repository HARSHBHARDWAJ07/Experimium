import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../shared/ui/Button";

function LoginForm({ onLogin }) {
  // Demo credentials
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("Demo@12345");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email and password required.");
      return;
    }

    // For testing: validate against demo credentials
    if (email === "demo@example.com" && password === "Demo@12345") {
      setError("");
      if (onLogin) onLogin({ email, password });

      // Redirect to expert dashboard
      navigate("/expert-dashboard");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <form
      className="max-w-md mx-auto p-8 bg-white rounded-lg shadow"
      onSubmit={handleSubmit}
    >
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-4 px-3 py-2 border rounded"
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full mb-4 px-3 py-2 border rounded"
        required
      />

      {error && <div className="text-red-500 mb-4 text-sm">{error}</div>}

      <Button variant="accent" size="lg" type="submit" className="w-full">
        Login
      </Button>

      <div className="mt-4 text-center">
        <a href="/forgot" className="text-vibrant-teal">
          Forgot password?
        </a>
      </div>

      {/* Demo credentials for testers */}
      <p className="mt-4 text-sm text-gray-500 text-center">
        Demo Email: <span className="font-mono">demo@example.com</span> <br />
        Demo Password: <span className="font-mono">Demo@12345</span>
      </p>
    </form>
  );
}

export default LoginForm;
