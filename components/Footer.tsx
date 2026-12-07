import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap benediction">
        <p className="label" style={{ color: "var(--red-glow)", marginBottom: 28 }}>
          The Benediction
        </p>
        <p className="benediction-text">
          <span>The Lord bless thee, and keep thee:</span>
          <span>the Lord make his face shine upon thee,</span>
          <span>and be gracious unto thee.</span>
        </p>
        <p className="meta" style={{ marginTop: 24 }}>
          Numbers 6:24–25
        </p>
      </div>

      <div className="wrap footer-grid">
        <div>
          <p className="display" style={{ fontSize: 30, color: "var(--paper)", lineHeight: 1.05 }}>
            Kyrios Family Church
          </p>
          <p className="it" style={{ color: "var(--night-muted)", marginTop: 8 }}>
            …life in all its fullness
          </p>
          <p className="meta" style={{ marginTop: 20, maxWidth: "34ch" }}>
            A Spirit-filled family church in Golf Estate, Lakowe, Ibeju-Lekki. Gathering since 2019.
          </p>
        </div>

        <div>
          <h3 className="label label-sm">Gather</h3>
          <ul>
            <li className="footer-link">Sunday · 9:00 AM</li>
            <li className="footer-link">Wednesday prayer · 6:30 PM</li>
            <li>
              <a className="footer-link" href="https://maps.google.com/?q=Golf+Estate+Lakowe+Ibeju-Lekki+Lagos" target="_blank" rel="noreferrer">
                Golf Estate, Lakowe ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="label label-sm">Pages</h3>
          <ul>
            {[
              ["/about", "About"],
              ["/sermons", "Sermons"],
              ["/events", "Events"],
              ["/visit", "Plan a visit"],
              ["/give", "Give"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label label-sm">Reach us</h3>
          <ul>
            <li>
              <a href="tel:+2348060046003" className="footer-link">
                0806 004 6003
              </a>
            </li>
            <li>
              <a href="mailto:hello@kyriosfamily.org" className="footer-link">
                hello@kyriosfamily.org
              </a>
            </li>
            {[
              ["Facebook", "https://facebook.com/KyriosFamilyChurch"],
              ["Instagram", "https://instagram.com/kyrios.church"],
              ["YouTube", "https://youtube.com/@kyriosfamilychurch"],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="footer-link" target="_blank" rel="noreferrer">
                  {label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Kyrios Family Church</span>
        <span>“For the Lord your God is in your midst.” Zephaniah 3:17</span>
      </div>
    </footer>
  );
}
