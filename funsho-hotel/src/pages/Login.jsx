import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Hotel,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      // The session cookie is managed by the backend.
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Please try again."
          : err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-container">
        <div className="login-brand">
          <div className="brand-content">
            <div className="brand-logo">
              <img src="/Logo.png" alt="Funsho Hotel Logo" />
            </div>

            <div className="brand-heading">
              <span className="brand-overline">WELCOME TO</span>
              <h1>FUNSHO HOTEL</h1>
              <p>Experience comfort, elegance and exceptional hospitality.</p>
            </div>

            <div className="brand-footer">
              <span className="brand-line"></span>
              <span>STAY RELAXED. FEEL AT HOME.</span>
              <span className="brand-line"></span>
            </div>
          </div>
        </div>

        <div className="login-form-section">
          <div className="login-form-wrapper">
            <div className="login-mobile-logo">
              <img src="/funsho-logo.png" alt="Funsho Hotel" />
            </div>

            <div className="login-heading">
              <div className="login-icon">
                <Hotel size={23} />
              </div>

              <span className="login-subtitle">STAFF PORTAL</span>

              <h2>Welcome back!</h2>

              <p>Sign in to access your hotel management dashboard.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>

                <div className="input-wrapper">
                  <Mail size={19} />

                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="password-label">
                  <label htmlFor="password">Password</label>
                </div>

                <div className="input-wrapper">
                  <LockKeyhole size={19} />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="remember-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
              </div>

              {error && (
                <div className="login-error" role="alert">
                  {error}
                </div>
              )}

              <button type="submit" className="login-button" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="login-security">
              <ShieldCheck size={17} />
              <span>Secure access for authorised hotel staff only.</span>
            </div>

            <div className="login-bottom">
              <span>© {new Date().getFullYear()} Funsho Hotel.</span>
              <span>All rights reserved.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Login;
