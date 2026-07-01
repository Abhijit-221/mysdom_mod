import { useState } from "react";
import { Mail, Phone, MapPin, Clock3, Send } from "lucide-react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow eyebrow--on-ink">Contact us</span>
          <h1 className="page-hero__title">Let's talk about your verification workflow</h1>
          <p className="page-hero__sub">
            Whether you're switching from another vendor or setting up background checks for the
            first time, our team will map out exactly what your roles need.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <div className="contact-info__item">
              <Mail size={18} />
              <div>
                <h4>Email</h4>
                <p>verify@mysdom.com</p>
              </div>
            </div>
            <div className="contact-info__item">
              <Phone size={18} />
              <div>
                <h4>Phone</h4>
                <p>+91 33 4000 1200</p>
              </div>
            </div>
            <div className="contact-info__item">
              <MapPin size={18} />
              <div>
                <h4>Office</h4>
                <p>Salt Lake Sector V, Kolkata, West Bengal, India</p>
              </div>
            </div>
            <div className="contact-info__item">
              <Clock3 size={18} />
              <div>
                <h4>Response time</h4>
                <p>We reply to every enquiry within one business day.</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {sent ? (
              <div className="contact-form__success">
                <h3>Message received.</h3>
                <p>Someone from our team will reach out to the email you provided.</p>
              </div>
            ) : (
              <>
                <div className="field-row">
                  <label className="field">
                    <span className="field__label">Full name</span>
                    <input name="name" value={form.name} onChange={handleChange} required />
                  </label>
                  <label className="field">
                    <span className="field__label">Work email</span>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required />
                  </label>
                </div>
                <label className="field">
                  <span className="field__label">Company name</span>
                  <input name="company" value={form.company} onChange={handleChange} required />
                </label>
                <label className="field">
                  <span className="field__label">How can we help?</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your hiring volume and the checks you're interested in."
                    required
                  />
                </label>
                <button type="submit" className="btn btn-primary btn-block">
                  Send message <Send size={15} />
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
