"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { pageImages } from "@/lib/pageImages";
import Rubric from "@/components/Rubric";
import Reveal from "@/components/Reveal";
import { weekly, specials, upcoming, formatDay, type ChurchEvent } from "@/lib/events";

export default function EventsPageClient() {
  // Date-dependent, so worked out after mount.
  const [next, setNext] = useState<ChurchEvent[] | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  useEffect(() => setNext(upcoming(specials)), []);

  return (
    <>
      <PageHeader
        image={pageImages.events}
        crumb="Events"
        title={
          <>
            What&apos;s on <span className="it red">at Kyrios.</span>
          </>
        }
        lede="Our weekly rhythm, plus the conferences and special services we hold through the year."
      />

      <section className="band">
        <div className="wrap">
          <Reveal>
            <Rubric name="Every week" note="no sign-up needed" />
          </Reveal>
          <ul className="events-list">
            {weekly.map((e) => (
              <Reveal as="li" key={e.id} className="event">
                <p className="event-when">
                  {e.recurring?.replace("Every ", "")}s
                  <small className="label label-sm red">{e.time}</small>
                </p>
                <div>
                  <h3>{e.title}</h3>
                  <p className="body-copy">{e.description}</p>
                </div>
                <div className="event-where meta">
                  <span>
                    <Clock size={14} /> {e.recurring}, {e.time}
                  </span>
                  <span>
                    <MapPin size={14} /> {e.location}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="band on-paper-2">
        <div className="wrap">
          <Reveal>
            <Rubric name="Special gatherings" />
          </Reveal>
          {next === null ? null : next.length > 0 ? (
            <ul className="events-list">
              {next.map((e) => {
                const d = formatDay(e.date!);
                return (
                  <Reveal as="li" key={e.id} className="event">
                    <p className="event-when">
                      {d.day} {d.month}
                      <small className="label label-sm red">{d.weekday}</small>
                    </p>
                    <div>
                      <h3>{e.title}</h3>
                      <p className="body-copy">{e.description}</p>
                    </div>
                    <div className="event-where meta">
                      <span>
                        <Clock size={14} /> {e.time}
                      </span>
                      <span>
                        <MapPin size={14} /> {e.location}
                      </span>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          ) : (
            <Reveal className="split" style={{ alignItems: "end" }}>
              <h2 className="display t-2" style={{ maxWidth: "13ch" }}>
                Nothing special on the calendar <span className="it">just yet.</span>
              </h2>
              <div>
                <p className="lede">
                  Sundays and Wednesdays carry on as normal. We hold conferences and special services through the
                  year, so watch this space.
                </p>
                <div style={{ marginTop: 24 }}>
                  <a href="https://wa.me/2348060046003" target="_blank" rel="noreferrer" className="link">
                    Ask to join the WhatsApp group <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="band on-night">
        <div className="wrap split" style={{ alignItems: "end" }}>
          <Reveal>
            <Rubric name="Stay in the loop" />
            <h2 className="display t-2" style={{ color: "var(--paper)" }}>
              Hear about it <span className="it red">first.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lede" style={{ marginBottom: 24 }}>
              Services, events, and announcements, delivered to your inbox.
            </p>
            {subscribed ? (
              <p className="t-4" role="status" style={{ color: "var(--paper)" }}>
                Thank you. You&apos;re on the list.
              </p>
            ) : (
              <form
                className="subscribe"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                }}
              >
                <label className="sr-only" htmlFor="sub-email">
                  Email address
                </label>
                <input id="sub-email" type="email" required placeholder="you@example.com" autoComplete="email" />
                <button type="submit" className="label">
                  Subscribe <ArrowRight size={15} />
                </button>
              </form>
            )}
            <p className="meta" style={{ marginTop: 18 }}>
              Or <Link href="/contact">send us a message</Link>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
