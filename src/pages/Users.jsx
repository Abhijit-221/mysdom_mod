import { NavLink } from "react-router-dom";
import { UserPlus, ShieldCheck, Eye, Settings2, ArrowRight, CheckCircle2 } from "lucide-react";
import "./Users.css";

const ROLES = [
  {
    icon: UserPlus,
    name: "HR Admin",
    can: ["Add and remove HR users", "Initiate candidate profiles", "Choose checks per role", "View and download all reports"],
  },
  {
    icon: Settings2,
    name: "HR Executive",
    can: ["Initiate candidate profiles", "Track case status", "Message candidates for missing documents"],
  },
  {
    icon: Eye,
    name: "Compliance Officer",
    can: ["Read-only access to all cases", "Export audit trails", "View consent records"],
  },
];

export default function Users() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow eyebrow--on-ink">For HR users</span>
          <h1 className="page-hero__title">Your HR team is who actually runs MySDOM</h1>
          <p className="page-hero__sub">
            Every client company adds its own HR users. They initiate candidate profiles,
            choose the checks a role needs, and stay in the loop until the case is closed —
            no IT ticket required.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Roles & permissions</span>
            <h2 className="section__title">Access matched to responsibility</h2>
            <p className="section__sub">
              An HR Admin sets up the workspace; Executives run day-to-day cases; Compliance
              gets visibility without edit access.
            </p>
          </div>
          <div className="card-grid">
            {ROLES.map((r) => (
              <div className="role-card" key={r.name}>
                <div className="role-card__icon">
                  <r.icon size={20} strokeWidth={1.8} />
                </div>
                <h3>{r.name}</h3>
                <ul>
                  {r.can.map((c) => (
                    <li key={c}>
                      <CheckCircle2 size={14} /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container users-flow">
          <div>
            <span className="eyebrow">A candidate's first week</span>
            <h2 className="section__title">What initiating a profile actually looks like</h2>
          </div>
          <ol className="users-flow__list">
            <li>
              <span>1</span>
              <div>
                <h4>HR opens "New candidate"</h4>
                <p>Enters name, role and email, then selects the checks this role requires.</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <h4>Candidate gets a secure link</h4>
                <p>They fill their own details, upload documents, and give digital consent — HR is never a document courier.</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <h4>HR tracks status in real time</h4>
                <p>Dashboard shows each check's progress, with nudges sent automatically for missing documents.</p>
              </div>
            </li>
            <li>
              <span>4</span>
              <div>
                <h4>Case closes, report downloads</h4>
                <p>A finished case file lands in the dashboard, ready to inform the hiring decision.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container cta-inline">
          <div>
            <h2 className="section__title">Add your HR team this week</h2>
            <p className="section__sub">
              <ShieldCheck size={14} style={{ verticalAlign: "-2px", marginRight: 4 }} />
              Every user gets role-based access from day one.
            </p>
          </div>
          <NavLink to="/signup" className="btn btn-primary">
            Create HR account <ArrowRight size={15} />
          </NavLink>
        </div>
      </section>
    </>
  );
}
