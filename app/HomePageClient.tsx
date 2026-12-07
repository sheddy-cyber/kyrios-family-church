"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import Rubric from "@/components/Rubric";
import Pastors from "@/components/Pastors";
import HymnBoard from "@/components/HymnBoard";
import SitePlan from "@/components/SitePlan";
import { useLenis } from "@/components/SmoothScroll";
import { sampleSermons, splitScripture } from "@/lib/sermons";
import { specials, upcoming, formatDay, type ChurchEvent } from "@/lib/events";

const WEEK = [
  { d: "Sun", on: true, time: "9:00", unit: "AM", what: "Sunday Service, Golf Estate" },
  { d: "Mon" },
  { d: "Tue" },
  { d: "Wed", on: true, time: "6:30", unit: "PM", what: "Online prayer, WhatsApp" },
  { d: "Thu" },
  { d: "Fri" },
  { d: "Sat" },
] as const;

export default function HomePageClient() {
  const lenis = useLenis();
  const heroImg = useRef<HTMLDivElement>(null);
  const [today, setToday] = useState<number | null>(null);
  const [next, setNext] = useState<ChurchEvent[]>([]);
  const [prayerSent, setPrayerSent] = useState(false);

  // Client-only values (date-dependent) are set after mount to keep hydration stable.
  useEffect(() => {
    const lagos = new Date(Date.now() + (new Date().getTimezoneOffset() + 60) * 60_000);
    setToday(lagos.getDay());
    setNext(upcoming(specials));
  }, []);

  // Slow parallax drift on the hero photograph, driven by Lenis.
  useEffect(() => {
    if (!lenis) return;
    const onScroll = ({ scroll }: { scroll: number }) => {
      if (scroll < window.innerHeight * 1.2 && heroImg.current) {
        heroImg.current.style.transform = `translate3d(0, ${scroll * 0.18}px, 0)`;
      }
    };
    lenis.on("scroll", onScroll);
    return () => lenis.off("scroll", onScroll);
  }, [lenis]);

  const [featured, ...rest] = sampleSermons.slice(0, 4);
  const f = splitScripture(featured.scripture);

  return (
    <>
      {/* ── I. CALL TO WORSHIP ─────────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-img" ref={heroImg}>
          <Image src="/hero-bg.jpg" alt="" fill priority sizes="100vw" quality={70} />
        </div>
        <div className="wrap hero-inner">
          <div>
            <p className="hero-kicker label">Kyrios Family Church · Lakowe, Ibeju-Lekki</p>
            <h1 id="hero-title" className="hero-title">
              <span className="line">
                <span>…life in</span>
              </span>{" "}
              <span className="line">
                <span>
                  all its <span className="it">fullness.</span>
                </span>
              </span>
            </h1>
            <span className="hero-ref">John 10:10</span>
            <p className="hero-copy">
              A young, Spirit-filled family church in Golf Estate, Lakowe. We gather every Sunday at 9:00 AM. Come as
              you are; there is a seat for you.
            </p>
            <div className="hero-ctas">
              <Link href="/visit" className="btn btn-red">
                Plan your first Sunday <ArrowRight size={16} />
              </Link>
              <Link href="/sermons" className="btn btn-line-light">
                Listen to a sermon
              </Link>
            </div>
          </div>
          <div className="hero-board">
            <HymnBoard />
          </div>
        </div>
      </section>

      {/* ── II. THE WELCOME ─────────────────────────── */}
      <section className="band" aria-labelledby="welcome-title">
        <div className="wrap">
          <Reveal>
            <Rubric name="The Welcome" />
          </Reveal>
          <div className="welcome-grid">
            <Reveal>
              <h2 id="welcome-title" className="sr-only">
                Welcome
              </h2>
              <p className="welcome-text dropcap">
                Kyrios Family Church is a young, Spirit-filled community in the Golf Estate, Lakowe. We are a growing
                family: small enough that everyone knows your name, and rooted enough that you will grow in faith.
              </p>
              <p className="welcome-text">
                Whether this is your first time or you are looking for a spiritual home, there is a seat at our table
                for you.
              </p>
              <div style={{ marginTop: 32 }}>
                <Link href="/about" className="link">
                  Read our story <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <ul className="facts" aria-label="The church at a glance">
                <li>
                  <span className="facts-k">Gathering since</span>
                  <span className="facts-v">2019</span>
                </li>
                <li>
                  <span className="facts-k">Members, and growing</span>
                  <span className="facts-v">30+</span>
                </li>
                <li>
                  <span className="facts-k">Church groups</span>
                  <span className="facts-v">5</span>
                </li>
                <li>
                  <span className="facts-k">Gatherings each week</span>
                  <span className="facts-v">2</span>
                </li>
                <li>
                  <span className="facts-k">Projector</span>
                  <span className="facts-v it" style={{ fontSize: 18 }}>
                    not yet, bring a Bible
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── III. THE WORD ─────────────────────────── */}
      <section className="band on-paper-2" aria-labelledby="word-title">
        <div className="wrap">
          <Reveal>
            <Rubric name="The Word" note="recent messages" />
            <div className="head-row">
              <h2 id="word-title" className="display t-2">
                Preached on Sunday, <span className="it">kept for the week.</span>
              </h2>
              <Link href="/sermons" className="link">
                The full library <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="word-grid">
            <Reveal>
              <Link href={`/sermons/${featured.id}`} className="featured">
                <div className="cover">
                  <div className="cover-top label label-sm">
                    <span>Latest · {featured.series}</span>
                    <span>{featured.duration}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
                    <p className="cover-ref">
                      {f.book}
                      <small>{f.verse}</small>
                    </p>
                    <span className="play-ring" aria-hidden>
                      <Play size={20} fill="currentColor" style={{ marginLeft: 3 }} />
                    </span>
                  </div>
                </div>
                <div className="featured-body">
                  <h3>{featured.title}</h3>
                  <p className="meta">
                    {featured.speaker} · {featured.date}
                  </p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <ol className="tracklist">
                {rest.map((s, i) => (
                  <li key={s.id} className="track">
                    <Link href={`/sermons/${s.id}`}>
                      <span className="track-n">{String(i + 2).padStart(2, "0")}</span>
                      <span>
                        <span className="track-title">{s.title}</span>
                      </span>
                      <span className="track-ref">{s.scripture}</span>
                      <span className="track-meta meta">
                        {s.speaker} · {s.date} · {s.duration}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── IV. ORDER OF SERVICE ─────────────────────────── */}
      <section className="band" aria-labelledby="order-title">
        <div className="wrap">
          <div className="split">
            <Reveal>
              <Rubric name="Order of Service" />
              <h2 id="order-title" className="display t-2">
                What a Sunday <span className="it">looks like.</span>
              </h2>
              <p className="lede" style={{ marginTop: 24, maxWidth: "34ch" }}>
                Here is how a Sunday morning at Kyrios runs, so nothing on your first visit catches you off guard.
              </p>
              <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link href="/visit" className="btn">
                  Plan your visit <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <ol className="order">
                {[
                  ["Praise & Worship", "led by the choir", "Spirit-led songs that set the tone for a real encounter with God."],
                  ["Prayer", "together", "We bring our thanks and our requests to God as one family."],
                  ["The Word", "Bible open", "Clear, grounded teaching from Rev. Isaac Daniel and the pastoral team."],
                  ["Children’s Church", "at the same time", "A safe, fun, faith-filled space for your little ones during the service."],
                  ["Fellowship", "after the service", "We linger. That is where the real community happens. Come and say hello."],
                ].map(([item, what, desc], i) => (
                  <li key={item}>
                    <span className="order-num">{["i", "ii", "iii", "iv", "v"][i]}.</span>
                    <div>
                      <div className="order-line">
                        <span className="order-item">{item}</span>
                        <span className="order-dots" aria-hidden />
                        <span className="order-what">{what}</span>
                      </div>
                      <p className="order-desc" style={{ marginTop: 6 }}>
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── V. ANNOUNCEMENTS ─────────────────────────── */}
      <section className="band on-card" aria-labelledby="week-title">
        <div className="wrap">
          <Reveal>
            <Rubric name="Announcements" note="our week, at a glance" />
            <div className="head-row">
              <h2 id="week-title" className="display t-2">
                Two days a week, <span className="it">every week.</span>
              </h2>
              <Link href="/events" className="link">
                All events <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
          <Reveal>
            <div className="week" role="list">
              {WEEK.map((d, i) => (
                <div key={d.d} role="listitem" className={`day${"on" in d ? " is-on" : ""}`}>
                  <span className="label label-sm day-name">
                    {d.d}
                    {today === i && <span className="day-today"> · today</span>}
                  </span>
                  {"on" in d ? (
                    <span className="day-body">
                      <span className="day-time" style={{ display: "block" }}>
                        {d.time}
                        <span style={{ fontSize: "0.5em" }}> {d.unit}</span>
                      </span>
                      <span className="day-what" style={{ display: "block", marginTop: 6 }}>
                        {d.what}
                      </span>
                    </span>
                  ) : (
                    <span className="sr-only">Nothing scheduled</span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          {next.length > 0 && (
            <Reveal>
              <div className="special">
                {next.map((e) => {
                  const d = formatDay(e.date!);
                  return (
                    <div key={e.id} className="special-row">
                      <span className="special-date">
                        {d.day} {d.month}
                        <small>{d.weekday}</small>
                      </span>
                      <span className="special-title">{e.title}</span>
                      <span className="meta">{e.time}</span>
                      <span className="tag red">Coming up</span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── VI. THE PASTORS ─────────────────────────── */}
      <section className="band" aria-labelledby="pastors-title">
        <div className="wrap">
          <Reveal>
            <Rubric name="Our Pastors" />
            <h2 id="pastors-title" className="display t-2" style={{ marginBottom: "clamp(32px, 5vw, 64px)", maxWidth: "16ch" }}>
              A husband and wife, <span className="it">shepherding a family.</span>
            </h2>
          </Reveal>
          <Pastors />
          <div className="pastors-joint">
            <p className="meta">Founded by Rev. Isaac Daniel in 2019.</p>
            <Link href="/about#our-ministers" className="link">
              More about our leadership <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── VII. THE OFFERING ─────────────────────────── */}
      <section className="band on-night" aria-labelledby="offering-title">
        <div className="wrap offering-grid">
          <Reveal>
            <Rubric name="The Offering" note="building fund" />
            <h2 id="offering-title" className="display t-2" style={{ color: "var(--paper)" }}>
              We have the land. <span className="it red">Now we build.</span>
            </h2>
            <div className="body-copy" style={{ marginTop: 24, fontSize: 18 }}>
              <p>
                Kyrios Family Church has acquired land to build its own place of worship. Your generosity will help us
                lay the first stone. Every gift, whatever the size, is a seed into something eternal.
              </p>
            </div>
            <ul className="funds">
              {[
                ["Building Fund", "Our permanent place of worship, on the new land"],
                ["General Giving & Tithe", "The church’s weekly life and ministry"],
                ["Welfare", "Members of our community who are in need"],
              ].map(([name, desc]) => (
                <li key={name}>
                  <Link href="/give">
                    <span className="funds-name">{name}</span>
                    <span className="funds-desc">{desc}</span>
                    <ArrowRight size={20} />
                  </Link>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/give" className="btn btn-red">
                Give online <ArrowRight size={16} />
              </Link>
              <Link href="/give#bank" className="btn btn-line-light">
                Bank transfer details
              </Link>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <SitePlan />
          </Reveal>
        </div>
      </section>

      {/* ── VIII. PRAYERS OF THE PEOPLE ─────────────────────────── */}
      <section className="band on-paper-2" aria-labelledby="prayer-title">
        <div className="wrap prayer-grid">
          <Reveal>
            <Rubric name="Prayers of the People" />
            <h2 id="prayer-title" className="display t-2">
              Tell us what <span className="it">to pray for.</span>
            </h2>
            <p className="lede" style={{ marginTop: 24, maxWidth: "32ch" }}>
              Write it down as plainly as you like. Our pastoral team will intercede on your behalf.
            </p>
            <p className="meta" style={{ marginTop: 20 }}>
              Prefer to talk? Call <a href="tel:+2348060046003">0806 004 6003</a>.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <form
              className="notecard"
              onSubmit={(e) => {
                e.preventDefault();
                setPrayerSent(true);
              }}
            >
              <div className="notecard-inner">
                {prayerSent ? (
                  <div className="prayer-sent" role="status">
                    <p className="display t-3">Thank you.</p>
                    <p className="lede" style={{ marginTop: 12 }}>
                      Your request is with the pastoral team. You are not carrying this alone.
                    </p>
                    <button type="button" className="link" style={{ marginTop: 24, background: "none", border: 0, cursor: "pointer" }} onClick={() => setPrayerSent(false)}>
                      Write another
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="notecard-row">
                      <label className="notecard-field">
                        <span className="label label-sm">Name</span>
                        <input className="ruled" type="text" name="name" autoComplete="name" placeholder="optional" />
                      </label>
                      <label className="notecard-field">
                        <span className="label label-sm">Email</span>
                        <input className="ruled" type="email" name="email" autoComplete="email" placeholder="optional" />
                      </label>
                    </div>
                    <label>
                      <span className="sr-only">Your prayer request</span>
                      <textarea className="ruled" name="request" rows={6} required placeholder="Dear church, please pray for…" />
                    </label>
                    <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                      <span className="meta">Name and email are optional.</span>
                      <button type="submit" className="btn">
                        Send request <ArrowRight size={16} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
