import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ProfileModal from "./ProfileModal";
import "./Navbar.css";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/clients", label: "Clients" },
  { to: "/users", label: "For HR Users" },
  { to: "/contact", label: "Contact Us" },
];

function initials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "U";
}

export default function Navbar() {
  const { user, isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [navigate]);

  return (
    <>
      <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <div className="container nav__inner">
          <NavLink to="/" className="nav__brand" aria-label="MySDOM home">
            <span className="nav__mark">
              <ShieldCheck size={20} strokeWidth={2.2} />
            </span>
            <span className="nav__wordmark">
              MySDOM
              <span className="nav__tag">background verified</span>
            </span>
          </NavLink>

          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            {isAuthenticated ? (
              <button
                className="nav__avatar"
                onClick={() => setProfileOpen(true)}
                aria-haspopup="dialog"
                aria-label={`Open profile for ${user.name}`}
              >
                <span className="nav__avatar-circle">{initials(user.name)}</span>
              </button>
            ) : (
              <div className="nav__auth-buttons">
                <NavLink to="/login" className="btn btn-ghost btn-sm">
                  Log in
                </NavLink>
                <NavLink to="/signup" className="btn btn-gold btn-sm">
                  Sign up
                </NavLink>
              </div>
            )}

            <button
              className="nav__burger"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="nav__mobile" role="dialog" aria-label="Mobile navigation">
            <nav className="nav__mobile-links">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) => `nav__mobile-link ${isActive ? "is-active" : ""}`}
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
            {!isAuthenticated && (
              <div className="nav__mobile-auth">
                <NavLink to="/login" className="btn btn-ghost btn-block">
                  Log in
                </NavLink>
                <NavLink to="/signup" className="btn btn-gold btn-block">
                  Sign up
                </NavLink>
              </div>
            )}
            {isAuthenticated && (
              <button
                className="btn btn-ghost btn-block"
                ref={closeBtnRef}
                onClick={() => {
                  setOpen(false);
                  setProfileOpen(true);
                }}
              >
                {user.name}'s profile
              </button>
            )}
          </div>
        )}
      </header>

      {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)} />}
    </>
  );
}
