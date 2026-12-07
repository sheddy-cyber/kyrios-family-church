"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Play, Pause, Search, Download, Share2, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { pageImages } from "@/lib/pageImages";
import Rubric from "@/components/Rubric";
import Reveal from "@/components/Reveal";
import { useLenis } from "@/components/SmoothScroll";
import { sampleSermons, splitScripture, coverTone, type Sermon } from "@/lib/sermons";

const ALL_SERIES = "All series";
const ALL_SPEAKERS = "All speakers";

export default function SermonsPageClient({ initialSermons = [] }: { initialSermons?: Sermon[] }) {
  const [search, setSearch] = useState("");
  const [series, setSeries] = useState(ALL_SERIES);
  const [speaker, setSpeaker] = useState(ALL_SPEAKERS);
  const [playing, setPlaying] = useState<Sermon["id"] | null>(null);
  const [copied, setCopied] = useState<Sermon["id"] | null>(null);
  const lenis = useLenis();

  // Real podcast episodes when the feed returns any, otherwise the sample library.
  const fromFeed = initialSermons.length > 0;
  const sermons = fromFeed ? initialSermons : sampleSermons;

  const seriesList = useMemo(() => [ALL_SERIES, ...Array.from(new Set(sermons.map((s) => s.series).filter(Boolean)))], [sermons]);
  const speakerList = useMemo(() => [ALL_SPEAKERS, ...Array.from(new Set(sermons.map((s) => s.speaker).filter(Boolean)))], [sermons]);

  const seriesCounts = useMemo(() => {
    const m = new Map<string, { count: number; scripture: string }>();
    sermons.forEach((s) => {
      const cur = m.get(s.series);
      m.set(s.series, { count: (cur?.count ?? 0) + 1, scripture: cur?.scripture || s.scripture });
    });
    return Array.from(m.entries()).slice(0, 3);
  }, [sermons]);

  const q = search.trim().toLowerCase();
  const filtered = sermons.filter(
    (s) =>
      (!q ||
        s.title.toLowerCase().includes(q) ||
        s.scripture?.toLowerCase().includes(q) ||
        s.description?.toLowerCase().includes(q)) &&
      (series === ALL_SERIES || s.series === series) &&
      (speaker === ALL_SPEAKERS || s.speaker === speaker),
  );

  const current = sermons.find((s) => s.id === playing);
  const clear = () => {
    setSearch("");
    setSeries(ALL_SERIES);
    setSpeaker(ALL_SPEAKERS);
  };

  const share = async (s: Sermon) => {
    const url = fromFeed ? window.location.href : `${window.location.origin}/sermons/${s.id}`;
    try {
      if (navigator.share) await navigator.share({ title: s.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(s.id);
        setTimeout(() => setCopied(null), 1800);
      }
    } catch {
      /* user dismissed the share sheet */
    }
  };

  return (
    <>
      <PageHeader
        image={pageImages.sermons}
        crumb="Sermons"
        title={
          <>
            The Word, <span className="it red">on repeat.</span>
          </>
        }
        lede="Every message and every series, to listen to again on the commute, or to share with someone who missed Sunday."
      />

      {/* Search + filters — stays under the nav while you browse */}
      <div className="filterbar">
        <div className="wrap filterbar-row" role="search">
          <label className="search">
            <Search size={17} aria-hidden style={{ color: "var(--ink-3)" }} />
            <span className="sr-only">Search sermons</span>
            <input type="search" placeholder="Search by title or scripture" value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>
          <div className="filter-selects">
            <label className="sr-only" htmlFor="f-series">
              Series
            </label>
            <select id="f-series" className="select" value={series} onChange={(e) => setSeries(e.target.value)}>
              {seriesList.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="f-speaker">
              Speaker
            </label>
            <select id="f-speaker" className="select" value={speaker} onChange={(e) => setSpeaker(e.target.value)}>
              {speakerList.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Now playing */}
      {current && (
        <div className="player" role="region" aria-label="Now playing">
          <div className="wrap player-row">
            <div className="player-now">
              <p className="label label-sm">Now playing</p>
              <p className="player-title">{current.title}</p>
              <p className="meta">{current.speaker}</p>
            </div>
            {current.audioUrl ? (
              <audio controls autoPlay src={current.audioUrl} />
            ) : (
              <p className="meta" style={{ flex: "2 1 280px" }}>
                Audio for this message is coming soon.
              </p>
            )}
            <button className="player-close" onClick={() => setPlaying(null)} aria-label="Close player">
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Register of messages */}
      <section className="band-tight" id="messages">
        <div className="wrap">
          <p className="meta count" style={{ marginBottom: 16 }} aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "message" : "messages"}
          </p>
          {filtered.length === 0 ? (
            <div className="empty">
              <p className="display t-3">Nothing matches that.</p>
              <button className="link" style={{ marginTop: 20, background: "none", border: 0, cursor: "pointer" }} onClick={clear}>
                Clear search and filters
              </button>
            </div>
          ) : (
            <ul className="register">
              {filtered.map((s) => {
                const isPlaying = playing === s.id;
                return (
                  <li key={s.id} className={`reg${isPlaying ? " is-playing" : ""}`}>
                    <button
                      className="reg-play"
                      onClick={() => setPlaying(isPlaying ? null : s.id)}
                      aria-label={isPlaying ? `Stop ${s.title}` : `Play ${s.title}`}
                    >
                      {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />}
                    </button>
                    <div>
                      <p className="label label-sm reg-series">{s.series}</p>
                      <h3 className="reg-title">{fromFeed ? s.title : <Link href={`/sermons/${s.id}`}>{s.title}</Link>}</h3>
                    </div>
                    <p className="meta reg-sub">
                      {s.speaker}
                      {s.scripture && (
                        <>
                          {" · "}
                          <span className="it">{s.scripture}</span>
                        </>
                      )}
                    </p>
                    <p className="meta reg-sub">
                      {s.date}
                      {s.duration && ` · ${s.duration}`}
                    </p>
                    <div className="reg-actions">
                      {s.audioUrl && (
                        <a className="icon-btn" href={s.audioUrl} download aria-label={`Download ${s.title}`}>
                          <Download size={17} />
                        </a>
                      )}
                      <button className="icon-btn" onClick={() => share(s)} aria-label={`Share ${s.title}`}>
                        {copied === s.id ? <span className="label label-sm">Copied</span> : <Share2 size={17} />}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Series */}
      <section className="band on-paper-2">
        <div className="wrap">
          <Reveal>
            <Rubric name="Browse by series" />
          </Reveal>
          <div className="series-grid">
            {seriesCounts.map(([name, info], i) => {
              const ref = splitScripture(info.scripture || "");
              return (
                <Reveal key={name} delay={i * 90}>
                  <button
                    className="series-card"
                    onClick={() => {
                      setSeries(name);
                      const list = document.getElementById("messages");
                      if (!list) return;
                      if (lenis) lenis.scrollTo(list, { offset: -170 });
                      else list.scrollIntoView();
                    }}
                  >
                    <div className={`cover ${coverTone(i)}`}>
                      <div className="cover-top label label-sm">
                        <span>Series</span>
                        <span>
                          {info.count} {info.count === 1 ? "message" : "messages"}
                        </span>
                      </div>
                      <p className="cover-ref" style={{ fontSize: "clamp(34px, 3.6vw, 52px)" }}>
                        {name}
                        {ref.book && <small className="it">{info.scripture}</small>}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
