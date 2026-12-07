import Link from "next/link";

/** One notice at a time, like the slip tucked into a bulletin. */
export default function AnnouncementBanner() {
  return (
    <div className="notice" role="region" aria-label="Announcement">
      <Link href="/give">
        <strong>Building fund</strong>
        <span>
          We have land in Lakowe<span className="notice-long"> — now we build a home for the family</span>.
        </span>
        <span className="notice-cta">Help us build</span>
      </Link>
    </div>
  );
}
