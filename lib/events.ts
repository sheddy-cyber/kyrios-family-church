export type ChurchEvent = {
  id: number;
  title: string;
  /** ISO date (YYYY-MM-DD) for one-off events; recurring events omit it. */
  date?: string;
  recurring?: string;
  time: string;
  location: string;
  description: string;
};

export const weekly: ChurchEvent[] = [
  {
    id: 1,
    title: "Sunday Service",
    recurring: "Every Sunday",
    time: "9:00 AM",
    location: "Golf Estate, Lakowe, Ibeju-Lekki, Lagos",
    description:
      "Our weekly gathering: Spirit-led worship, Bible-based preaching, and genuine community. The Children's Department runs at the same time. All are welcome.",
  },
  {
    id: 5,
    title: "Wednesday Online Prayer",
    recurring: "Every Wednesday",
    time: "6:30 PM",
    location: "WhatsApp community group",
    description:
      "A midweek prayer service in our WhatsApp community group. Bring your requests to God, pray together, and stay connected to the family wherever you are.",
  },
];

export const specials: ChurchEvent[] = [
  {
    id: 2,
    title: "Easter Conference: Good Friday",
    date: "2026-04-03",
    time: "6:00 PM",
    location: "Golf Estate, Lakowe, Ibeju-Lekki, Lagos",
    description:
      "The Easter Conference begins on Good Friday evening with a service of reflection, worship, and the Word. Come and prepare your heart for the resurrection celebration.",
  },
  {
    id: 3,
    title: "Easter Conference: Day 2",
    date: "2026-04-04",
    time: "10:00 AM",
    location: "Golf Estate, Lakowe, Ibeju-Lekki, Lagos",
    description:
      "A full morning of praise, teaching, and prayer as we journey toward Resurrection Sunday.",
  },
  {
    id: 4,
    title: "Resurrection Sunday",
    date: "2026-04-05",
    time: "9:00 AM",
    location: "Golf Estate, Lakowe, Ibeju-Lekki, Lagos",
    description:
      "The close of the Easter Conference. Join us as we celebrate the risen Christ with jubilant worship and a message of hope.",
  },
];

/** One-off events that haven't happened yet (compared by calendar day, Lagos time). */
export function upcoming(list: ChurchEvent[], now = new Date()): ChurchEvent[] {
  const today = new Date(now.getTime() + 60 * 60_000).toISOString().slice(0, 10);
  return list.filter((e) => e.date && e.date >= today).sort((a, b) => (a.date! < b.date! ? -1 : 1));
}

export function formatDay(iso: string) {
  const d = new Date(iso + "T12:00:00Z");
  return {
    day: d.toLocaleDateString("en-GB", { day: "numeric", timeZone: "UTC" }),
    month: d.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }),
    weekday: d.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" }),
  };
}
