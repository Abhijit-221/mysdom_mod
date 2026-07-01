import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Seal from "../components/Seal";
import "./Auth.css";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", orgName: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.orgName || !form.password) {
      setError("Fill in every field to create your HR account.");
      return;
    }
    setError("");
    signup(form);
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
          <h2>Set up your company's verification workspace.</h2>
          <p>
            Create an HR account to start initiating candidate profiles. You'll be able to invite
            teammates and set roles once you're in.
          </p>
        </div>
        <div className="auth__brand-seal">
          <Seal size={190} animate={false} />
        </div>
        <div className="auth__brand-quote">
          <strong>Bluepeak Finance, People Ops</strong>
          "The compliance vault alone justified the switch."
        </div>
      </div>

      <div className="auth__panel">
        <div className="auth__card">
          <NavLink to="/" className="auth__back">
            <ArrowLeft size={13} style={{ verticalAlign: "-2px", marginRight: 4 }} />
            Back to home
          </NavLink>
          <h1>Create your HR account</h1>
          <p className="auth__card-sub">
            Already using MySDOM? <NavLink to="/login">Log in</NavLink>
          </p>

          <form className="auth__form" onSubmit={handleSubmit}>
            <label className="field">
              <span className="field__label">Full name</span>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Ananya Sharma" />
            </label>
            <label className="field">
              <span className="field__label">Work email</span>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" />
            </label>
            <label className="field">
              <span className="field__label">Company name</span>
              <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="Northfield Tech" />
            </label>
            <label className="field">
              <span className="field__label">Password</span>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Create a password" />
            </label>
            {error && <span className="field-error">{error}</span>}
            <label className="checkbox-field">
              <input type="checkbox" required /> I agree to MySDOM's terms and candidate data handling policy.
            </label>
            <button type="submit" className="btn btn-primary btn-block">
              Create account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
