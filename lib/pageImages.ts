export type PageImage = {
  src: string;
  /** Empty: the photo is decorative behind the page title. */
  alt: string;
  /** CSS object-position, to keep the subject clear of the title. */
  position?: string;
  credit: { name: string; url: string };
};

/**
 * Header photographs for the inner pages (free Unsplash licence).
 * Swap any of these for the church's own photos when you have them:
 * drop the file in /public and set src to e.g. "/headers/about.jpg".
 */
export const pageImages = {
  about: {
    src: "https://images.unsplash.com/photo-1604072424771-7300bc5de457",
    alt: "",
    position: "50% 45%",
    credit: { name: "Danique Godwin", url: "https://unsplash.com/photos/IsLMV9Tane4" },
  },
  sermons: {
    src: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65",
    alt: "",
    position: "60% 50%",
    credit: { name: "Rod Long", url: "https://unsplash.com/photos/DRgrzQQsJDA" },
  },
  events: {
    src: "https://images.unsplash.com/photo-1517456793572-1d8efd6dc135",
    alt: "",
    position: "50% 35%",
    credit: { name: "Samantha Gades", url: "https://unsplash.com/photos/7J4T1XzpJgU" },
  },
  visit: {
    src: "https://images.unsplash.com/photo-1566728347635-dc5e9520b2a6",
    alt: "",
    position: "50% 12%",
    credit: { name: "Stephen Olatunde", url: "https://unsplash.com/photos/5ssJEHMd0Gw" },
  },
  give: {
    src: "https://images.unsplash.com/photo-1610079732357-0d20c1a98ceb",
    alt: "",
    position: "55% 50%",
    credit: { name: "Scott Blake", url: "https://unsplash.com/photos/DodJfxuH46I" },
  },
  contact: {
    src: "https://images.unsplash.com/photo-1565813086292-604790c8a97b",
    alt: "",
    position: "60% 35%",
    credit: { name: "Erika Giraud", url: "https://unsplash.com/photos/7KhbREQPFD4" },
  },
} satisfies Record<string, PageImage>;
