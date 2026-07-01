import { NavLink } from "react-router-dom";
import { Gavel, GraduationCap, Briefcase, CreditCard, ArrowRight, CheckCircle2 } from "lucide-react";
import "./Services.css";

const SERVICES = [
  {
    icon: Gavel,
    tag: "Criminal record check",
    title: "Know who you're bringing into the building",
    desc: "We screen court records, police verification and litigation history across the jurisdictions your candidate has lived and worked in, so a role isn't offered on trust alone.",
    points: [
      "District & sessions court record search",
      "Police clearance verification",
      "Global watchlist and sanctions screening",
      "Address-linked criminal history",
    ],
  },
  {
    icon: GraduationCap,
    tag: "Education verification",
    title: "Confirm the degree, not just the certificate",
    desc: "MySDOM verifies directly with universities, boards and issuing institutions — catching fabricated degrees, altered marksheets and diploma mills before they reach payroll.",
    points: [
      "Degree & marksheet authentication",
      "University / board direct confirmation",
      "Diploma mill and fake-institution detection",
      "International education verification",
    ],
  },
  {
    icon: Briefcase,
    tag: "Employment verification",
    title: "The resume, checked against reality",
    desc: "We confirm designation, tenure, salary band (where permitted) and reason for exit directly with HR contacts at previous employers, not just references the candidate hand-picked.",
    points: [
      "Tenure & designation confirmation",
      "Reporting manager / HR verification",
      "Reason for leaving cross-check",
      "Gap-in-employment review",
    ],
  },
  {
    icon: CreditCard,
    tag: "Credit check",
    title: "For roles built on financial trust",
    desc: "For finance, treasury and fiduciary roles, we pull credit bureau history and flag red flags like defaults, write-offs or active recovery proceedings.",
    points: [
      "Credit bureau history report",
      "Default & write-off flagging",
      "Active loan and liability summary",
      "Candidate consent captured digitally",
    ],
  },
];

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow eyebrow--on-ink">Services</span>
          <h1 className="page-hero__title">Four checks. One case file. Every hire.</h1>
          <p className="page-hero__sub">
            HR chooses which checks a role needs when a candidate profile is initiated —
            you're never paying for verification you didn't ask for.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-detail-list">
            {SERVICES.map((s, i) => (
              <div className={`service-detail ${i % 2 === 1 ? "service-detail--reverse" : ""}`} key={s.tag}>
                <div className="service-detail__visual">
                  <div className="service-detail__icon">
                    <s.icon size={30} strokeWidth={1.6} />
                  </div>
                  <span className="service-detail__index">0{i + 1}</span>
                </div>
                <div className="service-detail__copy">
                  <span className="eyebrow">{s.tag}</span>
                  <h2 className="service-detail__title">{s.title}</h2>
                  <p className="service-detail__desc">{s.desc}</p>
                  <ul className="service-detail__points">
                    {s.points.map((p) => (
                      <li key={p}>
                        <CheckCircle2 size={16} /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container cta-inline">
          <div>
            <h2 className="section__title">Not sure which checks your roles need?</h2>
            <p className="section__sub">
              Our onboarding team maps checks to role types — warehouse staff, field sales,
              finance, leadership — before your first candidate is added.
            </p>
          </div>
          <NavLink to="/contact" className="btn btn-primary">
            Talk to our team <ArrowRight size={15} />
          </NavLink>
        </div>
      </section>
    </>
  );
}
