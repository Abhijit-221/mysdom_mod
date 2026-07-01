import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Seal from "../components/Seal";
import "./Auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Enter your work email and password to continue.");
      return;
    }
    setError("");
    login({ email: form.email });
    navigate("/");
  };

  return (
    <div className="auth">
      <div className="auth__brand">
        <div className="auth__brand-top">
          <span className="auth__brand-logo">
            <ShieldCheck size={19} strokeWidth={2.2} />
          </span>
          <span className="auth__brand-name">MySDOM</span>
        </div>
        <div className="auth__brand-mid">
          <h2>Background verification your HR team controls.</h2>
          <p>
            Log in to initiate candidate profiles, track running checks, and download completed
            case files for your company.
          </p>
        </div>
        <div className="auth__brand-seal">
          <Seal size={190} animate={false} />
        </div>
        <div className="auth__brand-quote">
          <strong>Northfield Tech, HR</strong>
          "Our team initiates a case in under two minutes now."
        </div>
      </div>

      <div className="auth__panel">
        <div className="auth__card">
          <NavLink to="/" className="auth__back">
            <ArrowLeft size={13} style={{ verticalAlign: "-2px", marginRight: 4 }} />
            Back to home
          </NavLink>
          <h1>Log in to MySDOM</h1>
          <p className="auth__card-sub">
            New here? <NavLink to="/signup">Create an HR account</NavLink>
          </p>

          <form className="auth__form" onSubmit={handleSubmit}>
            <label className="field">
              <span className="field__label">Work email</span>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" />
            </label>
            <label className="field">
              <span className="field__label">Password</span>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" />
            </label>
            {error && <span className="field-error">{error}</span>}
            <div className="auth__row-between">
              <label className="checkbox-field">
                <input type="checkbox" /> Keep me logged in
              </label>
              <NavLink to="/contact">Forgot password?</NavLink>
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Log in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
