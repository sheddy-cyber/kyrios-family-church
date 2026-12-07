"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Pause, Share2, ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Rubric from "@/components/Rubric";
import { sampleSermons, splitScripture } from "@/lib/sermons";

/** Extra notes for messages that have them. Keyed by sermon id. */
const notes: Record<string, { description: string[]; outline: { time: string; point: string }[]; verse?: string }> = {
  "1": {
    description: [
      "In this message, Rev. Isaac takes us into the story of Hagar: a woman forgotten by the world but seen by God. From the depths of the wilderness, we discover that wherever you find yourself, you are never outside the gaze of a God who cares deeply and personally for you.",
      "This message is for anyone who has ever felt invisible, overlooked, or abandoned. God's eyes are on you, even now.",
    ],
    outline: [
      { time: "0:00", point: "Introduction: the woman nobody saw" },
      { time: "8:30", point: "Who is Hagar? The forgotten servant" },
      { time: "18:45", point: "The wilderness, when life breaks down" },
      { time: "28:00", point: "“You are the God who sees me”: El Roi" },
      { time: "38:15", point: "Being seen changes everything" },
      { time: "44:30", point: "Application and prayer" },
    ],
    verse: "She gave this name to the Lord who spoke to her: “You are the God who sees me.”",
  },
};

const toSeconds = (t: string) => t.split(":").reduce((acc, n) => acc * 60 + Number(n), 0);
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

export default function SermonDetail({ params }: { params: { id: string } }) {
  const sermon = sampleSermons.find((s) => String(s.id) === params.id) ?? sampleSermons[0];
  const extra = notes[String(sermon.id)];
  const total = (parseInt(sermon.duration) || 45) * 60;
  const ref = splitScripture(sermon.scripture);
  const related = sampleSermons.filter((s) => s.id !== sermon.id && s.series === sermon.series).concat(sampleSermons.filter((s) => s.series !== sermon.series)).slice(0, 3);

  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: sermon.title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* dismissed */
    }
  };

  return (
    <>
      <section className="on-night" style={{ paddingBlock: "clamp(40px, 6vw, 88px)" }}>
        <div className="wrap">
          <Link href="/sermons" className="link" style={{ marginBottom: "clamp(32px, 5vw, 56px)" }}>
            <ArrowLeft size={15} /> All sermons
          </Link>
          <div className="sermon-hero">
            <div>
              <p className="label red-glow">{sermon.series}</p>
              <h1 className="display t-1" style={{ color: "var(--paper)", marginTop: 18 }}>
                {sermon.title}
              </h1>
              <p className="lede" style={{ marginTop: 20 }}>
                {sermon.speaker}
              </p>
              <p className="meta" style={{ marginTop: 8 }}>
                {sermon.date} · {sermon.duration} · <span className="it">{sermon.scripture}</span>
              </p>
            </div>
            <div>
              <p className="display" style={{ fontSize: "clamp(64px, 9vw, 140px)", color: "var(--red-glow)", lineHeight: 0.9 }}>
                {ref.book}
                <span style={{ display: "block", fontSize: "0.45em", color: "var(--night-text)" }}>{ref.verse}</span>
              </p>
              <div className="scrubber" style={{ marginTop: 32 }}>
                <button className="big-play" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>
                  {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" style={{ marginLeft: 3 }} />}
                </button>
                <input type="range" min={0} max={total} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Seek" />
                <span className="timecode">
                  {fmt(pos)} / {fmt(total)}
                </span>
              </div>
              <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn btn-line-light btn-sm" onClick={share}>
                  <Share2 size={14} /> {copied ? "Link copied" : "Share"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap sermon-body">
          <div>
            <Reveal>
              <Rubric name="About this message" />
              {extra ? (
                <div className="body-copy" style={{ fontSize: 19 }}>
                  {extra.description.map((p, i) => (
                    <p key={i} className={i === 0 ? "dropcap" : undefined}>
                      {p}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="lede">Notes for this message are on their way. In the meantime, press play.</p>
              )}
            </Reveal>

            {extra && (
              <Reveal style={{ marginTop: 56 }}>
                <Rubric name="Outline" note="tap to jump" />
                <ol className="sermon-outline">
                  {extra.outline.map((o) => (
                    <li key={o.time}>
                      <button
                        onClick={() => {
                          setPos(toSeconds(o.time));
                          setPlaying(true);
                        }}
                      >
                        <span className="tc">{o.time}</span>
                        <span>{o.point}</span>
                        <Play size={13} aria-hidden />
                      </button>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}
          </div>

          <aside className="stack">
            {extra?.verse && (
              <Reveal>
                <Rubric name="Scripture" />
                <div className="scripture-block">
                  <blockquote>{extra.verse}</blockquote>
                  <p className="label label-sm red" style={{ marginTop: 14 }}>
                    {sermon.scripture} (NIV)
                  </p>
                </div>
              </Reveal>
            )}
            <Reveal>
              <Rubric name="Speaker" />
              <p className="t-4">{sermon.speaker}</p>
              <p className="meta">{sermon.speaker.startsWith("Rev.") ? "Founder & Senior Pastor" : "Pastor & Head of Choir"}</p>
            </Reveal>
            <Reveal className="related">
              <Rubric name="Keep listening" />
              {related.map((r) => (
                <Link key={r.id} href={`/sermons/${r.id}`}>
                  <p className="t-4" style={{ transition: "color .2s" }}>
                    {r.title}
                  </p>
                  <p className="meta">
                    {r.speaker} · {r.series}
                  </p>
                </Link>
              ))}
              <Link href="/sermons" className="link" style={{ marginTop: 20, border: 0 }}>
                Full library <ArrowRight size={15} />
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
