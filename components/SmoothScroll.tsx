"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const LenisContext = createContext<Lenis | null>(null);

/** Access the shared Lenis instance (null before mount or when reduced motion is on). */
export const useLenis = () => useContext(LenisContext);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // People who ask the OS for less motion get native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      autoRaf: true,
      // Frame-by-frame easing toward the target. 0.14 keeps the glide but
      // tracks the wheel closely, so scrolling never feels like it lags.
      lerp: 0.14,
      // In-page links (#our-ministers etc.) glide instead of jumping,
      // stopping below the sticky header.
      anchors: { offset: -88, duration: 0.8 },
      // Let native scrolling run inside anything marked data-lenis-prevent
      // (filter strips, menus, iframes).
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    setLenis(instance);

    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // New page: start at the top without animating through the old one.
  useEffect(() => {
    if (!lenis) return;
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        lenis.scrollTo(target as HTMLElement, { offset: -88, immediate: true });
        return;
      }
    }
    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
