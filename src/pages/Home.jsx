import { NavLink } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  CreditCard,
  Gavel,
  ClipboardList,
  UserCheck,
  FileCheck2,
  Clock3,
  Building2,
} from "lucide-react";
import Seal from "../components/Seal";
import "./Home.css";

const SERVICES = [
  {
    icon: Gavel,
    name: "Criminal record check",
    desc: "Court and police-record screening across jurisdictions, flagged clearly in the case file.",
  },
  {
    icon: GraduationCap,
    name: "Education verification",
    desc: "Degrees, diplomas and certifications confirmed directly with issuing institutions.",
  },
  {
    icon: Briefcase,
    name: "Employment verification",
    desc: "Past roles, tenure and reason for leaving, confirmed with previous employers.",
  },
  {
    icon: CreditCard,
    name: "Credit check",
    desc: "Credit history and financial standing, for roles that require fiduciary trust.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "HR initiates a case",
    desc: "Your HR user creates a candidate profile in MySDOM and selects the checks the role requires.",
    icon: ClipboardList,
  },
  {
    n: "02",
    title: "Candidate confirms details",
    desc: "The candidate receives a secure link, uploads documents and gives consent — no email chains.",
    icon: UserCheck,
  },
  {
    n: "03",
    title: "MySDOM verifies",
    desc: "Our verification team runs each selected check against primary sources and courts.",
    icon: ShieldCheck,
  },
  {
    n: "04",
    title: "Report lands in your dashboard",
    desc: "A single, clear case file — status, evidence and findings — ready for your hiring decision.",
    icon: FileCheck2,
  },
];

const STATS = [
  { num: "4.2M+", label: "Checks completed" },
  { num: "1,300+", label: "Hiring companies" },
  { num: "36 hrs", label: "Median turnaround" },
  { num: "99.3%", label: "Source-verified accuracy" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">Background verification, built for HR</span>
            <h1 className="hero__title">
              Every hire, <span className="hero__title-em">verified</span> before day one.
            </h1>
            <p className="hero__sub">
              MySDOM is the verification layer between your offer letter and your first day.
              Your HR team initiates a candidate profile, chooses the checks that matter —
              criminal, education, employment, credit — and we return one clear, evidence-backed
              case file.
            </p>
            <div className="hero__cta">
              <NavLink to="/signup" className="btn btn-primary">
                Start verifying candidates <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/services" className="btn btn-ghost">
                Explore our checks
              </NavLink>
            </div>
            <div className="hero__trustline">
              <ShieldCheck size={15} /> Trusted by talent teams at 1,300+ companies across India
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__seal-wrap">
              <Seal size={230} />
            </div>
            <div className="hero__card">
              <div className="hero__card-top">
                <span className="hero__card-id">CASE #MS-88214</span>
                <span className="hero__card-status">Verified</span>
              </div>
              <div className="hero__card-row">
                <span>Criminal record</span>
                <span className="dot dot--done" />
              </div>
              <div className="hero__card-row">
                <span>Education</span>
                <span className="dot dot--done" />
              </div>
              <div className="hero__card-row">
                <span>Employment</span>
                <span className="dot dot--done" />
              </div>
              <div className="hero__card-row">
                <span>Credit check</span>
                <span className="dot dot--pending" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="stats-band">
        <div className="container stats-band__grid">
          {STATS.map((s) => (
            <div key={s.label} className="stats-band__item">
              <span className="stats-band__num">{s.num}</span>
              <span className="stats-band__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <div className="container about__grid">
          <div>
            <span className="eyebrow">Why MySDOM exists</span>
            <h2 className="section__title">One verification partner for every client we work with</h2>
          </div>
          <p className="about__body">
            MySDOM works with multiple companies at once — from fast-growing startups to
            established enterprises. Each client's HR and talent teams get their own workspace
            to initiate candidate profiles, track case status, and receive verification reports,
            while our screening team runs the actual checks against primary sources: courts,
            universities, employers and credit bureaus. The result is a hiring process your
            legal, compliance and people teams can all stand behind.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">The process</span>
            <h2 className="section__title">From candidate profile to case file, in four steps</h2>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <div className="step-card" key={s.n}>
                <div className="step-card__top">
                  <span className="step-card__n">{s.n}</span>
                  <s.icon size={20} strokeWidth={1.8} />
                </div>
                <h3 className="step-card__title">{s.title}</h3>
                <p className="step-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">What we check</span>
            <h2 className="section__title">Four core verifications, chosen per role</h2>
            <p className="section__sub">
              HR selects only what a role needs — a warehouse hire and a finance controller
              don't need the same screening.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div className="service-card" key={s.name}>
                <div className="service-card__icon">
                  <s.icon size={22} strokeWidth={1.8} />
                </div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="services-grid__foot">
            <NavLink to="/services" className="btn btn-ghost">
              See all services <ArrowRight size={15} />
            </NavLink>
          </div>
        </div>
      </section>

      {/* CLIENTS STRIP */}
      <section className="section section--ink">
        <div className="container clients-strip">
          <div className="clients-strip__copy">
            <span className="eyebrow eyebrow--on-ink">Our clients</span>
            <h2 className="section__title section__title--on-ink">
              Multiple companies. One verification standard.
            </h2>
            <p className="clients-strip__sub">
              Each client company gets dedicated HR users who can initiate, track and download
              verification cases for their own candidates only.
            </p>
            <NavLink to="/clients" className="btn btn-gold">
              Meet our clients <ArrowRight size={15} />
            </NavLink>
          </div>
          <div className="clients-strip__grid">
            {["Northfield Tech", "Aravali Retail", "Coastline Logistics", "Bluepeak Finance", "Orbit Health", "Nimbus Analytics"].map(
              (name) => (
                <div className="clients-strip__logo" key={name}>
                  <Building2 size={16} /> {name}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2 className="section__title">Ready to bring verification in-house?</h2>
            <p className="cta-band__sub">
              <Clock3 size={14} /> Most HR teams are live and initiating their first case within a day.
            </p>
          </div>
          <div className="hero__cta">
            <NavLink to="/signup" className="btn btn-primary">
              Create an HR account
            </NavLink>
            <NavLink to="/contact" className="btn btn-ghost">
              Talk to sales
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
