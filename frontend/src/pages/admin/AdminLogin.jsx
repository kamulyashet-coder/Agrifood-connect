import { Link } from "react-router-dom";
import { useState } from "react";
import "./admin.css";

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === "admin@agrifood.com" &&
      password === "Admin@123"
    ) {
      onLogin();
    } else {
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-login-logo">
          🌿
        </div>

        <p className="admin-brand-name">
          AGRIFOOD CONNECT
        </p>

        <h1>Administrator Login</h1>

        <p className="admin-description">
          Welcome back! Sign in to manage your marketplace.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="admin-login-button"
          >
            Login as Administrator
          </button>

        </form>

        <div className="admin-demo-details">
          <strong>Demo Login Credentials</strong>

          <p>Email: admin@agrifood.com</p>

          <p>Password: Admin@123</p>
        </div>

        <p className="admin-login-footer">
          AgriFood Connect · Administrator Portal
        </p>

      </div>
    </div>
  );
}
