"use client";

import { useEffect, useState } from "react";

type Next = { day: string; month: string; when: string; head: string };

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** Works out the next Sunday service in Lagos time (WAT, UTC+1, no DST). */
function nextSunday(now = new Date()): Next {
  const lagos = new Date(now.getTime() + (now.getTimezoneOffset() + 60) * 60_000);
  const dow = lagos.getDay();
  const minutes = lagos.getHours() * 60 + lagos.getMinutes();
  const SERVICE_START = 9 * 60;
  const SERVICE_END = 12 * 60 + 30;

  let addDays = (7 - dow) % 7;
  let head = "Next Sunday";
  let when = "";

  if (dow === 0 && minutes < SERVICE_START) {
    head = "This morning";
    when = "Doors open soon";
  } else if (dow === 0 && minutes < SERVICE_END) {
    head = "Today";
    when = "Service is on now";
  } else {
    if (dow === 0) addDays = 7;
    when = addDays === 1 ? "Tomorrow" : `In ${addDays} days`;
    if (addDays <= 6) head = "This Sunday";
  }

  const d = new Date(lagos);
  d.setDate(lagos.getDate() + addDays);
  return { day: String(d.getDate()).padStart(2, "0"), month: MONTHS[d.getMonth()], when, head };
}

/** One character per slot; " " is a spacer, "_" an empty slot waiting for a card. */
function Slots({ text, delay = 0 }: { text: string; delay?: number }) {
  const chars = text.split("");
  return (
    <>
      {chars.map((c, i) =>
        c === " " ? (
          <span key={i} className="slot slot-gap" />
        ) : c === ":" ? (
          <span key={i} className="slot slot-gap" style={{ fontSize: 26 }}>
            :
          </span>
        ) : (
          <span key={`${i}-${c}`} className={`slot${c !== "_" ? " flip" : ""}`} style={{ animationDelay: `${delay + i * 70}ms` }}>
            {c === "_" ? "" : c}
          </span>
        ),
      )}
    </>
  );
}

export default function HymnBoard() {
  const [next, setNext] = useState<Next | null>(null);

  useEffect(() => {
    setNext(nextSunday());
    const t = setInterval(() => setNext(nextSunday()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="hymnboard"
      role="img"
      aria-label={next ? `${next.head}: Sunday ${next.day} ${next.month}, 9:00 AM at Golf Estate, Lakowe` : "Sunday service, 9:00 AM"}
    >
      <p className="hymnboard-head" aria-hidden>
        {next?.head ?? "Sunday Service"}
      </p>
      <div className="hymnboard-row" aria-hidden>
        <Slots text={next ? `${next.day} ${next.month}` : "__ ___"} />
      </div>
      <div className="hymnboard-row" aria-hidden>
        <Slots text="9:00 AM" delay={350} />
      </div>
      <div className="hymnboard-foot" aria-hidden>
        <strong>{next?.when ?? "Every Sunday"}</strong>
        <span>Golf Estate, Lakowe</span>
      </div>
    </div>
  );
}
