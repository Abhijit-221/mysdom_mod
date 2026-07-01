import {
  LayoutDashboard,
  UploadCloud,
  Link2,
  Lock,
  BarChart3,
  Smartphone,
  ArrowRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "./Products.css";

const PRODUCTS = [
  {
    icon: LayoutDashboard,
    name: "HR Dashboard",
    desc: "One workspace per client company. Every HR user sees the cases they initiated, filterable by status, check type and candidate.",
  },
  {
    icon: UploadCloud,
    name: "Bulk candidate upload",
    desc: "Initiate 1 or 500 candidate profiles at once with a CSV template — useful for campus drives and bulk hiring.",
  },
  {
    icon: Smartphone,
    name: "Candidate self-service portal",
    desc: "Candidates upload documents, give digital consent and track their own case status without calling HR.",
  },
  {
    icon: Link2,
    name: "ATS & HRMS integrations",
    desc: "Trigger a MySDOM check the moment a candidate moves to 'offer stage' in your existing hiring tools.",
  },
  {
    icon: Lock,
    name: "Compliance vault",
    desc: "Every report, consent form and audit trail stored encrypted, exportable for your legal and compliance reviews.",
  },
  {
    icon: BarChart3,
    name: "Turnaround analytics",
    desc: "See average case turnaround, discrepancy rate and check-wise breakdown across your hiring pipeline.",
  },
];

export default function Products() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow eyebrow--on-ink">Products</span>
          <h1 className="page-hero__title">The platform your HR team actually works in</h1>
          <p className="page-hero__sub">
            Verification is the service. The dashboard is how your team stays in control of it —
            initiating cases, tracking status and pulling reports without a single spreadsheet.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container dashboard-preview">
          <div className="dashboard-mock">
            <div className="dashboard-mock__sidebar">
              <div className="dashboard-mock__logo">MySDOM</div>
              {["Overview", "Candidates", "Cases", "Reports", "Team"].map((item, i) => (
                <div key={item} className={`dashboard-mock__nav-item ${i === 1 ? "is-active" : ""}`}>
                  {item}
                </div>
              ))}
            </div>
            <div className="dashboard-mock__main">
              <div className="dashboard-mock__header">
                <span>Candidates · Northfield Tech</span>
                <span className="btn btn-gold btn-sm">+ New candidate</span>
              </div>
              <div className="dashboard-mock__table">
                <div className="dashboard-mock__row dashboard-mock__row--head">
                  <span>Candidate</span>
                  <span>Checks</span>
                  <span>Status</span>
                </div>
                {[
                  ["A. Sharma", "Criminal · Education", "Verified"],
                  ["R. Bose", "Employment · Credit", "In progress"],
                  ["M. Iyer", "Education", "Verified"],
                  ["P. Nair", "Criminal · Employment", "Pending docs"],
                ].map(([name, checks, status]) => (
                  <div className="dashboard-mock__row" key={name}>
                    <span>{name}</span>
                    <span className="dashboard-mock__muted">{checks}</span>
                    <span className={`dashboard-mock__status dashboard-mock__status--${status.split(" ")[0].toLowerCase()}`}>
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="dashboard-preview__copy">
            <span className="eyebrow">Built for HR, not IT</span>
            <h2 className="section__title">Every candidate, one view</h2>
            <p className="section__sub">
              Your HR users log in, see exactly the candidates they've initiated, and never touch
              a system built for developers. Compliance officers get read-only access to the same
              cases, with a full audit trail.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Platform features</span>
            <h2 className="section__title">Everything around the checks themselves</h2>
          </div>
          <div className="card-grid">
            {PRODUCTS.map((p) => (
              <div className="product-card" key={p.name}>
                <div className="product-card__icon">
                  <p.icon size={20} strokeWidth={1.8} />
                </div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-inline">
          <div>
            <h2 className="section__title">See the dashboard on your own candidates</h2>
            <p className="section__sub">We'll set up a sandbox workspace with sample cases for your team.</p>
          </div>
          <NavLink to="/signup" className="btn btn-primary">
            Request a walkthrough <ArrowRight size={15} />
          </NavLink>
        </div>
      </section>
    </>
  );
}
