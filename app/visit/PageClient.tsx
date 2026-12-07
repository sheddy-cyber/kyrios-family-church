"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, BookOpen } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { pageImages } from "@/lib/pageImages";
import Rubric from "@/components/Rubric";
import Reveal from "@/components/Reveal";
import HymnBoard from "@/components/HymnBoard";

const faqs = [
  {
    q: "What should I wear?",
    a: "Come as you are, literally. Some people dress up, some come casual. There's no dress code at Kyrios. We just want you comfortable and present.",
  },
  {
    q: "Do I need to bring a Bible?",
    a: "It helps: we don't have a projector yet, so a Bible lets you follow along with the message. If you don't have one, don't let that stop you from coming. We'll make sure you're taken care of.",
  },
  {
    q: "What about my children?",
    a: "Children are very welcome. Our Children's Department runs during the service, so your little ones will be engaged, safe, and learning in an age-appropriate environment.",
  },
  {
    q: "Will I be asked to give money?",
    a: "We receive an offering during the service, but it's never mandatory. As a first-time guest, please feel no pressure at all. Come, receive, and simply enjoy the service.",
  },
  {
    q: "How do I connect with the community?",
    a: "After the service, please don't rush off: that's when the real community happens. Come and say hello, introduce yourself to our leadership, and we'll make sure you feel at home. We also have a WhatsApp community group where we stay connected through the week.",
  },
];

export default function VisitPageClient() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHeader
        image={pageImages.visit}
        crumb="Plan a visit"
        title={
          <>
            Your first <span className="it red">Sunday.</span>
          </>
        }
        lede="Whether it's your first Sunday or your fiftieth, we want you to feel at home the moment you walk in."
      />

      {/* Times */}
      <section className="band">
        <div className="wrap">
          <Reveal>
            <Rubric name="When we gather" />
          </Reveal>
          <Reveal className="times">
            <div className="time is-main">
              <span className="label">Sunday</span>
              <span className="time-big">
                9:00<small> AM</small>
              </span>
              <span className="t-4">Sunday Service</span>
              <p className="meta">Our main weekly gathering: worship, the Word, and fellowship. Children&apos;s Department runs alongside.</p>
            </div>
            <div className="time">
              <span className="label">Wednesday</span>
              <span className="time-big">
                6:30<small> PM</small>
              </span>
              <span className="t-4">Midweek Prayer</span>
              <p className="meta">Online, in our WhatsApp community group. A midweek anchor for your soul.</p>
            </div>
            <div className="time">
              <span className="label">Through the year</span>
              <span className="time-big" style={{ color: "var(--ink-3)" }}>
                TBA
              </span>
              <span className="t-4">Conferences</span>
              <p className="meta">
                Special services and programmes. <Link href="/events">See what&apos;s on</Link>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Order of service */}
      <section className="band on-paper-2">
        <div className="wrap split">
          <Reveal>
            <Rubric name="Order of Service" />
            <h2 className="display t-2">
              How the morning <span className="it">runs.</span>
            </h2>
            <p className="lede" style={{ marginTop: 24, maxWidth: "34ch" }}>
              Bring your Bible: we don&apos;t have a projector yet!
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ol className="order">
              {[
                ["Worship", "Spirit-led praise and worship that sets the tone for a real encounter with God."],
                ["Prayer", "We bring our thanks and our requests to God together, as one family."],
                ["The Word", "Clear, grounded, Bible-based teaching from Rev. Isaac Daniel and the pastoral team."],
                ["Children", "Our Children's Department runs during the service: a safe, fun, faith-filled space."],
                ["Fellowship", "After the service, we linger. Come say hello. No one leaves a stranger."],
              ].map(([item, desc], i) => (
                <li key={item}>
                  <span className="order-num">{["i", "ii", "iii", "iv", "v"][i]}.</span>
                  <div>
                    <span className="order-item">{item}</span>
                    <p className="order-desc" style={{ marginTop: 6 }}>
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Location */}
      <section className="band">
        <div className="wrap split" style={{ alignItems: "stretch" }}>
          <Reveal>
            <Rubric name="Finding us" />
            <h2 className="display t-2" style={{ marginBottom: 32 }}>
              Golf Estate, <span className="it">Lakowe.</span>
            </h2>
            <ul className="directions">
              <li>
                <MapPin size={18} />
                <div>
                  <p className="label label-sm muted">Address</p>
                  <p>Golf Estate, Lakowe, Ibeju-Lekki, Lagos, Nigeria</p>
                </div>
              </li>
              <li>
                <Clock size={18} />
                <div>
                  <p className="label label-sm muted">Service</p>
                  <p>Sundays, 9:00 AM</p>
                </div>
              </li>
              <li>
                <BookOpen size={18} />
                <div>
                  <p className="label label-sm muted">Not sure where to go?</p>
                  <p>
                    Message us on <a href="https://wa.me/2348060046003">WhatsApp</a> before you set off.
                  </p>
                </div>
              </li>
            </ul>
            <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-start" }}>
              <a href="https://maps.google.com/?q=Golf+Estate+Lakowe+Ibeju-Lekki+Lagos" target="_blank" rel="noreferrer" className="btn">
                Get directions <ArrowRight size={16} />
              </a>
            </div>
            <div style={{ marginTop: 40 }}>
              <HymnBoard />
            </div>
          </Reveal>
          <Reveal className="map-frame" delay={120}>
            <iframe
              src="https://www.google.com/maps?q=Golf+Estate+Lakowe+Ibeju-Lekki+Lagos&output=embed"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map to Kyrios Family Church, Golf Estate, Lakowe"
              data-lenis-prevent
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="band on-card">
        <div className="wrap split">
          <Reveal>
            <Rubric name="Questions" />
            <h2 className="display t-2">
              You may be <span className="it">wondering…</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="qa">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q} className={`qa-item${isOpen ? " is-open" : ""}`}>
                    <h3>
                      <button className="qa-q" aria-expanded={isOpen} aria-controls={`qa-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                        {f.q}
                        <span className="qa-icon" aria-hidden />
                      </button>
                    </h3>
                    <div className="qa-a" id={`qa-${i}`} role="region">
                      <div>
                        <p>{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="band on-night">
        <div className="wrap split" style={{ alignItems: "end" }}>
          <Reveal>
            <h2 className="display t-1" style={{ color: "var(--paper)" }}>
              See you <span className="it red">Sunday.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lede">Have a question before you come? Reach out. We respond quickly.</p>
            <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="https://wa.me/2348060046003" target="_blank" rel="noreferrer" className="btn btn-red">
                WhatsApp us <ArrowRight size={16} />
              </a>
              <Link href="/contact" className="btn btn-line-light">
                Send a message
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
