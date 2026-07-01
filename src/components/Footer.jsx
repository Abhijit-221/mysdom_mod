import { NavLink } from "react-router-dom";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__mark">
            <span className="nav__mark">
              <ShieldCheck size={18} strokeWidth={2.2} />
            </span>
            <span className="footer__wordmark">MySDOM</span>
          </div>
          <p className="footer__desc">
            The background verification layer for hiring teams — criminal, education, employment
            and credit checks, initiated by HR and delivered as one clear case file.
          </p>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/clients">Clients</NavLink>
        </div>

        <div className="footer__col">
          <h4>Platform</h4>
          <NavLink to="/users">For HR Users</NavLink>
          <NavLink to="/login">Log in</NavLink>
          <NavLink to="/signup">Create account</NavLink>
          <NavLink to="/contact">Contact us</NavLink>
        </div>

        <div className="footer__col">
          <h4>Reach us</h4>
          <span className="footer__contact"><Mail size={14} /> verify@mysdom.com</span>
          <span className="footer__contact"><Phone size={14} /> +91 33 4000 1200</span>
          <span className="footer__contact"><MapPin size={14} /> Kolkata, India</span>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} MySDOM Verification Services Pvt. Ltd.</span>
        <span className="footer__seal-tag">
          <ShieldCheck size={13} /> ISO 27001-aligned data handling
        </span>
      </div>
    </footer>
  );
}
