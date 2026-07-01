import { Building2, Quote, ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import "./Clients.css";

const CLIENTS = [
  { name: "Northfield Tech", industry: "Software · 2,400 employees" },
  { name: "Aravali Retail", industry: "Retail chain · 6,100 employees" },
  { name: "Coastline Logistics", industry: "Logistics · 3,800 employees" },
  { name: "Bluepeak Finance", industry: "NBFC · 900 employees" },
  { name: "Orbit Health", industry: "Healthcare · 1,700 employees" },
  { name: "Nimbus Analytics", industry: "Data & AI · 540 employees" },
  { name: "Kestrel Manufacturing", industry: "Manufacturing · 4,200 employees" },
  { name: "Harborline BPO", industry: "Business services · 8,900 employees" },
];

const TESTIMONIALS = [
  {
    quote:
      "We moved from three different vendors to MySDOM for every check. Our HR team initiates a case in under two minutes now.",
    name: "Head of Talent Acquisition",
    org: "Northfield Tech",
  },
  {
    quote:
      "The compliance vault alone justified the switch — every consent form and report in one exportable place for audits.",
    name: "VP, People Operations",
    org: "Bluepeak Finance",
  },
  {
    quote:
      "Bulk upload during our campus drive cut our verification backlog from three weeks to four days.",
    name: "Campus Hiring Lead",
    org: "Harborline BPO",
  },
];

export default function Clients() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow eyebrow--on-ink">Clients</span>
          <h1 className="page-hero__title">Companies that hire on verified information</h1>
          <p className="page-hero__sub">
            From software teams to logistics fleets, our clients span industries — what they
            share is a hiring process that doesn't take a resume at face value.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="client-grid">
            {CLIENTS.map((c) => (
              <div className="client-card" key={c.name}>
                <div className="client-card__mark">
                  <Building2 size={18} />
                </div>
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.industry}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">In their words</span>
            <h2 className="section__title">What HR teams say after switching</h2>
          </div>
          <div className="card-grid">
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <Quote size={22} className="testimonial-card__icon" />
                <p className="testimonial-card__quote">{t.quote}</p>
                <div className="testimonial-card__attr">
                  <span className="testimonial-card__name">{t.name}</span>
                  <span className="testimonial-card__org">{t.org}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-inline">
          <div>
            <h2 className="section__title">Bring your company on board</h2>
            <p className="section__sub">
              We'll set up your client workspace and add your first HR users within one business day.
            </p>
          </div>
          <NavLink to="/signup" className="btn btn-primary">
            Become a client <ArrowRight size={15} />
          </NavLink>
        </div>
      </section>
    </>
  );
}
