import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, LogOut, ShieldCheck, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./ProfileModal.css";

function initials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "U";
}

export default function ProfileModal({ onClose }) {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const dialogRef = useRef(null);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    orgName: user?.orgName || "",
    role: user?.role || "HR Admin",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
  };

  const handleLogout = () => {
    logout();
    onClose();
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="modal-panel__header">
          <div className="modal-panel__id">
            <span className="modal-panel__avatar">{initials(user.name)}</span>
            <div>
              <h3 id="profile-modal-title">Your profile</h3>
              <p className="modal-panel__sub">
                <ShieldCheck size={13} /> {user.orgName}
              </p>
            </div>
          </div>
          <button className="modal-panel__close" onClick={onClose} aria-label="Close profile">
            <X size={20} />
          </button>
        </div>

        <div className="modal-panel__stats">
          <div>
            <span className="modal-panel__stat-num">{user.initiatedCases ?? 0}</span>
            <span className="modal-panel__stat-label">Cases initiated</span>
          </div>
          <div>
            <span className="modal-panel__stat-num">{user.role}</span>
            <span className="modal-panel__stat-label">Role</span>
          </div>
          <div>
            <span className="modal-panel__stat-num">{user.memberSince}</span>
            <span className="modal-panel__stat-label">Member since</span>
          </div>
        </div>

        <form className="modal-panel__form" onSubmit={handleSave}>
          <label className="field">
            <span className="field__label">Full name</span>
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label className="field">
            <span className="field__label">Work email</span>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label className="field">
            <span className="field__label">Company / Client name</span>
            <input name="orgName" value={form.orgName} onChange={handleChange} required />
          </label>
          <label className="field">
            <span className="field__label">Role</span>
            <select name="role" value={form.role} onChange={handleChange}>
              <option>HR Admin</option>
              <option>HR Executive</option>
              <option>Talent Acquisition</option>
              <option>Compliance Officer</option>
            </select>
          </label>

          <div className="modal-panel__actions">
            <button type="submit" className="btn btn-primary">
              <Save size={15} /> Save changes
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleLogout}>
              <LogOut size={15} /> Log out
            </button>
          </div>
          {saved && <p className="modal-panel__saved">Profile updated.</p>}
        </form>
      </div>
    </div>
  );
}
