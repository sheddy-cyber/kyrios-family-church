export type Sermon = {
  id: string | number;
  title: string;
  series: string;
  speaker: string;
  date: string;
  duration: string;
  scripture: string;
  description?: string;
  audioUrl?: string;
};

/** Sample messages, used until the podcast feed returns real episodes. */
export const sampleSermons: Sermon[] = [
  { id: 1, title: "When God Sees You", series: "The God Who Sees", speaker: "Rev. Isaac Daniel", date: "March 9, 2025", duration: "48 min", scripture: "Genesis 16:13" },
  { id: 2, title: "The Wilderness Season", series: "The God Who Sees", speaker: "Pastor Bisola Daniel", date: "March 2, 2025", duration: "42 min", scripture: "Exodus 3:1-5" },
  { id: 3, title: "Unshakeable", series: "Roots & Wings", speaker: "Rev. Isaac Daniel", date: "Feb 23, 2025", duration: "51 min", scripture: "Psalm 46:1-3" },
  { id: 4, title: "Called by Name", series: "Identity in Christ", speaker: "Rev. Isaac Daniel", date: "Feb 16, 2025", duration: "38 min", scripture: "Isaiah 43:1" },
  { id: 5, title: "The Power of One", series: "Roots & Wings", speaker: "Pastor Bisola Daniel", date: "Feb 9, 2025", duration: "44 min", scripture: "John 12:24" },
  { id: 6, title: "Positioned for Purpose", series: "Identity in Christ", speaker: "Rev. Isaac Daniel", date: "Feb 2, 2025", duration: "55 min", scripture: "Jeremiah 29:11" },
  { id: 7, title: "Living Waters", series: "The God Who Sees", speaker: "Rev. Isaac Daniel", date: "Jan 26, 2025", duration: "39 min", scripture: "John 4:14" },
  { id: 8, title: "The God of New Things", series: "New Year, New Season", speaker: "Rev. Isaac Daniel", date: "Jan 5, 2025", duration: "62 min", scripture: "Isaiah 43:19" },
];

/** Splits "Genesis 16:13" into book ("Genesis") and reference ("16:13") for cover typesetting. */
export function splitScripture(ref: string): { book: string; verse: string } {
  const m = ref.match(/^(.*?)\s+(\d[\d:,\-–\s]*)$/);
  return m ? { book: m[1], verse: m[2] } : { book: ref, verse: "" };
}

const COVER_TONES = ["", "cover-red", "cover-paper"] as const;
export const coverTone = (i: number) => COVER_TONES[i % COVER_TONES.length];
