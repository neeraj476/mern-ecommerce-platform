import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .reg * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  /* ── full page ── */
  .reg {
    background: #0f1117;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
    overflow: hidden;
  }

  /* mesh bg — same as hero */
  .reg::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 15% 60%, rgba(192,38,211,0.15) 0%, transparent 70%),
      radial-gradient(ellipse 50% 60% at 85% 30%, rgba(124,58,237,0.12) 0%, transparent 70%);
    z-index: 0;
  }
  .reg::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(46,51,71,0.3) 1px, transparent 1px),
      linear-gradient(90deg, rgba(46,51,71,0.3) 1px, transparent 1px);
    background-size: 40px 40px;
    z-index: 0;
  }

  /* ── card ── */
  .reg-card {
    position: relative;
    z-index: 1;
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 20px;
    padding: 40px 36px;
    width: 100%;
    max-width: 420px;
  }

  /* logo / brand */
  .reg-brand {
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

  .reg-subtitle {
    text-align: center;
    font-size: 13px;
    color: #7b8099;
    margin-bottom: 32px;
  }

  .reg-title {
    font-size: 22px;
    font-weight: 800;
    color: #e8eaf0;
    text-align: center;
    letter-spacing: -0.4px;
    margin-bottom: 24px;
  }

  /* ── inputs ── */
  .reg-field {
    margin-bottom: 14px;
  }

  .reg-label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: #7b8099;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    margin-bottom: 6px;
  }

  .reg-input {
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
  .reg-input::placeholder { color: #4a4f66; }
  .reg-input:focus {
    border-color: #c026d3;
    box-shadow: 0 0 0 3px rgba(192,38,211,0.12);
  }

  /* ── submit ── */
  .reg-submit {
    width: 100%;
    padding: 13px;
    margin-top: 6px;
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
  .reg-submit:hover    { opacity: 0.88; transform: translateY(-1px); }
  .reg-submit:active   { transform: translateY(0); }
  .reg-submit:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }

  /* ── divider ── */
  .reg-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 22px 0;
  }
  .reg-divider::before,
  .reg-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #2e3347;
  }
  .reg-divider span {
    font-size: 12px;
    color: #4a4f66;
    white-space: nowrap;
  }

  /* ── footer link ── */
  .reg-footer {
    text-align: center;
    font-size: 13px;
    color: #7b8099;
  }
  .reg-footer a {
    color: #e879f9;
    text-decoration: none;
    font-weight: 600;
    transition: opacity 0.18s;
  }
  .reg-footer a:hover { opacity: 0.8; }

  /* ── error ── */
  .reg-error {
    font-size: 13px;
    color: #f87171;
    background: rgba(239,68,68,0.08);
    border: 1px solid rgba(239,68,68,0.2);
    border-radius: 8px;
    padding: 10px 14px;
    margin-bottom: 14px;
    text-align: center;
  }

  /* password strength */
  .reg-strength {
    display: flex;
    gap: 4px;
    margin-top: 6px;
  }
  .reg-strength-bar {
    flex: 1;
    height: 3px;
    border-radius: 99px;
    background: #2e3347;
    transition: background 0.3s;
  }
  .reg-strength-bar.weak   { background: #f87171; }
  .reg-strength-bar.medium { background: #facc15; }
  .reg-strength-bar.strong { background: #4ade80; }
`;

/* password strength */
const getStrength = (pw) => {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 6)  score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) || /[0-9]/.test(pw)) score++;
  return score; // 0–3
};

const strengthClass = (i, score) => {
  if (i >= score) return "";
  if (score === 1) return "weak";
  if (score === 2) return "medium";
  return "strong";
};

const Register = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuthStore();

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error,    setError]    = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(formData);
      if (useAuthStore.getState().user) navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Try again.");
    }
  };

  const strength = getStrength(formData.password);

  return (
    <>
      <style>{css}</style>

      <div className="reg">
        <div className="reg-card">

          {/* brand */}
          <Link to="/" className="reg-brand">DripStore</Link>
          <p className="reg-subtitle">Create your account to start shopping</p>

          {error && <div className="reg-error">{error}</div>}

          <form onSubmit={handleSubmit}>

            <div className="reg-field">
              <label className="reg-label">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                className="reg-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="reg-field">
              <label className="reg-label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="reg-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="reg-field">
              <label className="reg-label">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Min. 6 characters"
                className="reg-input"
                value={formData.password}
                onChange={handleChange}
                required
              />
              {/* strength bars */}
              {formData.password && (
                <div className="reg-strength">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className={`reg-strength-bar ${strengthClass(i, strength)}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="reg-submit" disabled={loading}>
              {loading ? "Creating account…" : "Create Account →"}
            </button>

          </form>

          <div className="reg-divider"><span>OR</span></div>

          <p className="reg-footer">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>

        </div>
      </div>
    </>
  );
};

export default Register;