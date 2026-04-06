import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .lgn * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  .lgn {
    background: #0f1117;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
    overflow: hidden;
  }

  /* mesh bg */
  .lgn::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 85% 60%, rgba(192,38,211,0.15) 0%, transparent 70%),
      radial-gradient(ellipse 50% 60% at 15% 30%, rgba(124,58,237,0.12) 0%, transparent 70%);
    z-index: 0;
  }
  .lgn::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(46,51,71,0.3) 1px, transparent 1px),
      linear-gradient(90deg, rgba(46,51,71,0.3) 1px, transparent 1px);
    background-size: 40px 40px;
    z-index: 0;
  }

  /* card */
  .lgn-card {
    position: relative;
    z-index: 1;
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 20px;
    padding: 40px 36px;
    width: 100%;
    max-width: 420px;
  }

  /* brand */
  .lgn-brand {
    display: block;
    text-align: center;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.5px;
    text-decoration: none;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 6px;
  }

  .lgn-subtitle {
    text-align: center;
    font-size: 13px;
    color: #7b8099;
    margin-bottom: 32px;
  }

  /* field */
  .lgn-field { margin-bottom: 14px; }

  .lgn-label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: #7b8099;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    margin-bottom: 6px;
  }

  .lgn-input {
    width: 100%;
    background: #232736;
    border: 1px solid #2e3347;
    border-radius: 9px;
    padding: 11px 14px;
    color: #e8eaf0;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .lgn-input::placeholder { color: #4a4f66; }
  .lgn-input:focus {
    border-color: #c026d3;
    box-shadow: 0 0 0 3px rgba(192,38,211,0.12);
  }

  /* forgot */
  .lgn-forgot {
    display: block;
    text-align: right;
    font-size: 12px;
    color: #7b8099;
    text-decoration: none;
    margin-top: 6px;
    transition: color 0.18s;
  }
  .lgn-forgot:hover { color: #e879f9; }

  /* submit */
  .lgn-submit {
    width: 100%;
    padding: 13px;
    margin-top: 20px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.02em;
    transition: opacity 0.2s, transform 0.15s;
  }
  .lgn-submit:hover    { opacity: 0.88; transform: translateY(-1px); }
  .lgn-submit:active   { transform: translateY(0); }
  .lgn-submit:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }

  /* error */
  .lgn-error {
    font-size: 13px;
    color: #f87171;
    background: rgba(239,68,68,0.08);
    border: 1px solid rgba(239,68,68,0.2);
    border-radius: 8px;
    padding: 10px 14px;
    margin-bottom: 14px;
    text-align: center;
  }

  /* divider */
  .lgn-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 22px 0;
  }
  .lgn-divider::before,
  .lgn-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #2e3347;
  }
  .lgn-divider span { font-size: 12px; color: #4a4f66; white-space: nowrap; }

  /* footer */
  .lgn-footer {
    text-align: center;
    font-size: 13px;
    color: #7b8099;
  }
  .lgn-footer a {
    color: #e879f9;
    text-decoration: none;
    font-weight: 600;
    transition: opacity 0.18s;
  }
  .lgn-footer a:hover { opacity: 0.8; }
`;

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuthStore();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error,    setError]    = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(formData);
      if (useAuthStore.getState().user) navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid email or password.");
    }
  };

  return (
    <>
      <style>{css}</style>

      <div className="lgn">
        <div className="lgn-card">

          {/* brand */}
          <Link to="/" className="lgn-brand">DripStore</Link>
          <p className="lgn-subtitle">Welcome back — sign in to continue</p>

          {error && <div className="lgn-error">{error}</div>}

          <form onSubmit={handleSubmit}>

            <div className="lgn-field">
              <label className="lgn-label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="lgn-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lgn-field">
              <label className="lgn-label">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="lgn-input"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <a href="#" className="lgn-forgot">Forgot password?</a>
            </div>

            <button type="submit" className="lgn-submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign In →"}
            </button>

          </form>

          <div className="lgn-divider"><span>OR</span></div>

          <p className="lgn-footer">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>

        </div>
      </div>
    </>
  );
};

export default Login;