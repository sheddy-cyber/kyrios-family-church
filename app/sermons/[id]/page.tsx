import type { Metadata } from "next";
import SermonDetailClient from "./SermonDetailClient";
import { sampleSermons } from "@/lib/sermons";

// Prebuild every sermon page so opening one is instant, not a server round trip.
export function generateStaticParams() {
  return sampleSermons.map((s) => ({ id: String(s.id) }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const s = sampleSermons.find((x) => String(x.id) === params.id);
  if (!s) return { title: "Sermon" };
  return {
    title: s.title,
    description: `${s.title}: a message by ${s.speaker} on ${s.scripture}, from the ${s.series} series at Kyrios Family Church.`,
  };
}

export default function SermonPage({ params }: { params: { id: string } }) {
  return <SermonDetailClient id={params.id} />;
}
