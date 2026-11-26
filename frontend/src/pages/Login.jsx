
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

export default function Login() {
  const [params] = useSearchParams();
  const [role, setRole] = useState(
    params.get("role") === "seller" ? "seller" : "buyer"
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    if (role === "buyer") {
      localStorage.setItem("agrifoodBuyer", JSON.stringify({ email }));
      navigate("/dashboard");
    } else {
      setMessage(
        "Seller login UI is ready. Member 2 will connect the seller dashboard here."
      );
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <div className="auth-picture">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh market produce"
          />
          <div>
            <Link to="/" className="brand auth-brand">
              🌱 AgriFood<span>Connect</span>
            </Link>
            <span className="eyebrow">
              A COMMUNITY THAT GROWS TOGETHER
            </span>
            <h2>
              Closer to the
              <br />
              <em>source.</em>
            </h2>
            <p>
              Fresh food, familiar faces and meaningful local connections.
            </p>
          </div>
        </div>

        <div className="auth-content">
          <Link to="/" className="back-link">
            ← Back to home
          </Link>

          <div className="auth-form-wrap">
            <span className="eyebrow">WELCOME BACK</span>
            <h1>
              Good to see <em>you.</em>
            </h1>
            <p>
              Choose how you'd like to connect with AgriFood Connect.
            </p>

            <div className="role-switch">
              <button
                className={role === "buyer" ? "active" : ""}
                onClick={() => {
                  setRole("buyer");
                  setMessage("");
                }}
              >
                🛍️ Buyer
              </button>

              <button
                className={role === "seller" ? "active" : ""}
                onClick={() => {
                  setRole("seller");
                  setMessage("");
                }}
              >
                🌾 Seller
              </button>
            </div>

            <form onSubmit={submit}>
              <label>
                Email address
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </label>

              <div className="auth-options">
                <label className="check">
                  <input type="checkbox" />
                  Remember me
                </label>
                <a href="mailto:hello@agrifoodconnect.example">
                  Forgot password?
                </a>
              </div>

              <button className="button full">
                Sign in as {role} →
              </button>

              {message && <p className="message">{message}</p>}
            </form>

            <p className="switch-text">
              New to our community?{" "}
              <Link to="/register">Create an account</Link>
            </p>

            {/* Admin Login Link */}
            <div className="admin-login-link">
              <p>Are you an administrator?</p>
              <Link to="/admin">Admin Login →</Link>
            </div>

            <small className="demo-note">
              Frontend demonstration only. Authentication will be connected later.
            </small>
          </div>
        </div>
      </div>
    </main>
  );
}
