import { NavLink } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seal from "../components/Seal";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <Seal size={140} animate={false} label="UNVERIFIED" />
        <span className="eyebrow">Case not found</span>
        <h1>This page didn't pass verification.</h1>
        <p>The link may be outdated, or the page has moved. Let's get you back on record.</p>
        <NavLink to="/" className="btn btn-primary">
          <ArrowLeft size={15} /> Back to home
        </NavLink>
      </div>
    </section>
  );
}
