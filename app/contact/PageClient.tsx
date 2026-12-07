"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { pageImages } from "@/lib/pageImages";
import Rubric from "@/components/Rubric";
import Reveal from "@/components/Reveal";

const empty = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(empty);
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <PageHeader
        image={pageImages.contact}
        crumb="Contact"
        title={
          <>
            We&apos;d love to <span className="it red">hear from you.</span>
          </>
        }
        lede="A question, a prayer need, or just hello. Someone from the church will get back to you."
      />

      <section className="band">
        <div className="wrap contact-grid">
          <div className="stack">
            <Reveal>
              <Rubric name="Reach us directly" />
              <ul className="channels">
                <li>
                  <a href="https://wa.me/2348060046003" target="_blank" rel="noreferrer">
                    <span className="channel-v">WhatsApp</span>
                    <span className="meta">The quickest way to reach us</span>
                    <ArrowUpRight size={20} />
                  </a>
                </li>
                <li>
                  <a href="tel:+2348060046003">
                    <span className="channel-v">0806 004 6003</span>
                    <span className="meta">Phone</span>
                    <ArrowUpRight size={20} />
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@kyriosfamily.org">
                    <span className="channel-v">hello@kyriosfamily.org</span>
                    <span className="meta">Email</span>
                    <ArrowUpRight size={20} />
                  </a>
                </li>
                <li>
                  <a href="https://maps.google.com/?q=Golf+Estate+Lakowe+Ibeju-Lekki+Lagos" target="_blank" rel="noreferrer">
                    <span className="channel-v">Golf Estate, Lakowe</span>
                    <span className="meta">Ibeju-Lekki, Lagos, Nigeria</span>
                    <ArrowUpRight size={20} />
                  </a>
                </li>
              </ul>
            </Reveal>
            <Reveal>
              <p className="label label-sm muted" style={{ marginBottom: 10 }}>
                Office hours
              </p>
              <p>Monday to Friday, 10:00 AM – 4:00 PM</p>
              <p className="muted">Saturday by appointment</p>
            </Reveal>
            <Reveal>
              <p className="label label-sm muted" style={{ marginBottom: 12 }}>
                Elsewhere
              </p>
              <div className="socials">
                {[
                  ["Facebook", "https://facebook.com/KyriosFamilyChurch"],
                  ["Instagram", "https://instagram.com/kyrios.church"],
                  ["YouTube", "https://youtube.com/@kyriosfamilychurch"],
                ].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="link">
                    {label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <Rubric name="Write to us" />
            {submitted ? (
              <div className="sent" role="status">
                <p className="display t-3">Message received.</p>
                <p className="lede" style={{ marginTop: 14 }}>
                  Thank you for reaching out, {form.name.split(" ")[0] || "friend"}. A member of our team will get back to you within 24 hours.
                </p>
                <button
                  className="btn btn-line"
                  style={{ marginTop: 28 }}
                  onClick={() => {
                    setSubmitted(false);
                    setForm(empty);
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                className="stack"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="form-row">
                  <label className="field">
                    <span className="label label-sm field-label">Full name</span>
                    <input className="input" required autoComplete="name" value={form.name} onChange={set("name")} />
                  </label>
                  <label className="field">
                    <span className="label label-sm field-label">Email</span>
                    <input className="input" type="email" required autoComplete="email" value={form.email} onChange={set("email")} />
                  </label>
                </div>
                <div className="form-row">
                  <label className="field">
                    <span className="label label-sm field-label">
                      Phone <span className="muted" style={{ textTransform: "none", letterSpacing: 0 }}>(optional)</span>
                    </span>
                    <input className="input" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} />
                  </label>
                  <label className="field">
                    <span className="label label-sm field-label">About</span>
                    <select className="select input" required value={form.subject} onChange={set("subject")}>
                      <option value="">Choose one…</option>
                      {["General enquiry", "Prayer request", "Pastoral counselling", "Ministry partnership", "Membership", "Media & press"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="field">
                  <span className="label label-sm field-label">Message</span>
                  <textarea className="textarea" required rows={6} placeholder="How can we help?" value={form.message} onChange={set("message")} />
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                  <p className="meta">Your details stay with the church.</p>
                  <button type="submit" className="btn">
                    Send message <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="map-frame" style={{ border: 0, minHeight: 420 }}>
        <iframe
          src="https://www.google.com/maps?q=Golf+Estate+Lakowe+Ibeju-Lekki+Lagos&output=embed"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Map to Kyrios Family Church"
          data-lenis-prevent
        />
      </section>
    </>
  );
}
