"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useLenis } from "./SmoothScroll";

const links = [
  { href: "/about", label: "About", note: "Our story" },
  { href: "/sermons", label: "Sermons", note: "Listen" },
  { href: "/events", label: "Events", note: "What's on" },
  { href: "/visit", label: "Visit", note: "First Sunday" },
  { href: "/contact", label: "Contact", note: "Say hello" },
];

export default function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Hairline under the nav once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Close the sheet on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Freeze page scroll under the open sheet; close on Escape.
  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      // Sheet sits flush under the nav wherever the nav currently is.
      const bottom = navRef.current?.getBoundingClientRect().bottom ?? 72;
      document.documentElement.style.setProperty("--sheet-top", `${Math.max(0, bottom)}px`);
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header ref={navRef} className={`nav${scrolled ? " is-scrolled" : ""}`}>
        <div className="wrap nav-row">
          <Link href="/" className="brand" aria-label="Kyrios Family Church, home">
            <Image src="/kyrios-logo.png" alt="" width={838} height={592} className="brand-mark" priority />
            <span>
              <span className="brand-name">Kyrios Family Church</span>
              <span className="brand-motto">…life in all its fullness</span>
            </span>
          </Link>

          <nav aria-label="Main">
            <ul className="nav-links">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <Link href="/give" className="btn btn-red nav-give">
              Give
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="menu-btn-text">{open ? "Close" : "Menu"}</span>
              <span className="menu-btn-lines" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`sheet${open ? " is-open" : ""}`} aria-hidden={!open} data-lenis-prevent>
        <nav aria-label="Mobile">
          <ul className="sheet-links">
            {[{ href: "/", label: "Home", note: "Start here" }, ...links, { href: "/give", label: "Give", note: "Build with us" }].map(
              (l, i) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={pathname === l.href ? "page" : undefined}
                    style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                    <span>{l.note}</span>
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="sheet-foot">
          <p className="label label-sm" style={{ color: "var(--night-muted)" }}>
            Sundays · 9:00 AM · Golf Estate, Lakowe
          </p>
          <Link href="/visit" className="btn btn-red btn-block" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            Plan your first Sunday <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </>
  );
}
