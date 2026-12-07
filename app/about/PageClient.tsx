"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { pageImages } from "@/lib/pageImages";
import Rubric from "@/components/Rubric";
import Reveal from "@/components/Reveal";
import Pastors from "@/components/Pastors";

const statements = [
  {
    label: "Our Mission",
    content:
      "To glorify God by making disciples who love God, love people, and serve the world, beginning right here in Lakowe and spreading outward.",
  },
  {
    label: "Our Vision",
    content:
      "A church where every person, young or old, new or seasoned, discovers their God-given identity, grows in faith, and becomes an agent of transformation in their community.",
  },
  {
    label: "Our Values",
    content:
      "Word-centred. Spirit-empowered. Family-hearted. We take the Bible seriously, depend on the Holy Spirit fully, and treat every member like family.",
  },
];

const journey = [
  { year: "2019", event: "Kyrios Family Church is founded by Rev. Isaac Daniel in Golf Estate, Lakowe, Ibeju-Lekki: a small gathering with a big vision." },
  { year: "2020", event: "The church keeps meeting and growing through the pandemic, discovering that community and the Word are anchors in uncertain times." },
  { year: "2022", event: "Church groups are established, making room for deeper fellowship, discipleship, and pastoral care within the congregation." },
  { year: "2023", event: "The Children's Department is formally launched under Sis. Jane Idike, giving the church's youngest members a space of their own." },
  { year: "2025", event: "The worship ministry expands under Pastor Bisola Daniel and Bro. Shedrach Idike, developing a richer culture of praise." },
  { year: "2026", event: "Kyrios Family Church acquires land to build a permanent place of worship, a milestone in the life of the church." },
];

const beliefs = [
  { title: "Scripture", body: "The Bible is the inspired, inerrant Word of God, our supreme authority in all matters of faith and life.", scripture: "2 Timothy 3:16–17 · 2 Peter 1:20–21" },
  { title: "The Trinity", body: "One God, eternally existent in three persons: Father, Son, and Holy Spirit, equal in nature, distinct in person.", scripture: "Matthew 28:19 · 2 Corinthians 13:14" },
  { title: "Salvation", body: "Salvation is by grace alone, through faith alone, in Christ alone: a free gift received by all who repent and believe.", scripture: "Ephesians 2:8–9 · John 3:16 · Romans 10:9" },
  { title: "The Holy Spirit", body: "The Holy Spirit ministers today, indwelling, empowering, and gifting every believer for life and service.", scripture: "Acts 1:8 · 1 Corinthians 12:7–11 · Galatians 5:22–23" },
  { title: "The Church", body: "The Church is the body of Christ, called to make disciples of all nations through worship, community, mission, and service.", scripture: "Matthew 16:18 · Ephesians 1:22–23 · Matthew 28:19–20" },
  { title: "Eternity", body: "The dead will be raised bodily: eternal life with God for all who believe, and eternal separation for those who reject Him.", scripture: "John 11:25 · 1 Corinthians 15:51–57 · Revelation 20:11–15" },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export default function AboutPageClient() {
  return (
    <>
      <PageHeader
        image={pageImages.about}
        crumb="About"
        title={
          <>
            Planted in faith, <span className="it red">growing</span> by grace.
          </>
        }
        lede="A young, growing church in Lakowe, Ibeju-Lekki: watered by community and flourishing by the grace of God."
      />

      {/* Mission · Vision · Values */}
      <section className="band">
        <div className="wrap">
          <Reveal>
            <Rubric name="What we're here for" />
          </Reveal>
          <div className="statements">
            {statements.map((s, i) => (
              <Reveal key={s.label} className="statement" delay={i * 80}>
                <span className="label red">{s.label}</span>
                <p>{s.content}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="band on-paper-2">
        <div className="wrap">
          <Reveal>
            <Rubric name="Our Journey" note="2019 to now" />
            <h2 className="display t-2" style={{ marginBottom: "clamp(32px, 5vw, 64px)", maxWidth: "14ch" }}>
              Seven years, <span className="it">one family.</span>
            </h2>
          </Reveal>
          <ol className="timeline">
            {journey.map((j) => (
              <Reveal as="li" key={j.year}>
                <span className="timeline-year">{j.year}</span>
                <p>{j.event}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Beliefs */}
      <section className="band">
        <div className="wrap">
          <Reveal>
            <Rubric name="What we believe" note="articles of faith" />
            <h2 className="display t-2" style={{ marginBottom: "clamp(32px, 5vw, 64px)", maxWidth: "16ch" }}>
              The ground <span className="it">we stand on.</span>
            </h2>
          </Reveal>
          <div className="articles">
            {beliefs.map((b, i) => (
              <Reveal key={b.title} className="article" delay={(i % 2) * 100}>
                <div className="article-head">
                  <span className="article-num">{ROMAN[i]}.</span>
                  <h3>{b.title}</h3>
                </div>
                <p>{b.body}</p>
                <cite>{b.scripture}</cite>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="our-ministers" className="band on-paper-2" style={{ scrollMarginTop: "var(--nav-h)" }}>
        <div className="wrap">
          <Reveal>
            <Rubric name="Our Pastors" />
            <h2 className="display t-2" style={{ marginBottom: "clamp(32px, 5vw, 64px)", maxWidth: "16ch" }}>
              Leading the house, <span className="it">together.</span>
            </h2>
          </Reveal>
          <Pastors />
        </div>
      </section>

      {/* CTA */}
      <section className="band on-night">
        <div className="wrap">
          <Reveal className="split" style={{ alignItems: "end" }}>
            <h2 className="display t-1" style={{ color: "var(--paper)" }}>
              Come as <span className="it red">you are.</span>
            </h2>
            <div>
              <p className="lede">
                You don&apos;t have to have it all together to find a home here. We are a family, and families make room.
              </p>
              <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link href="/visit" className="btn btn-red">
                  Plan your visit <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn btn-line-light">
                  Ask us anything
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
