"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLenis } from "./SmoothScroll";

type Props = {
  src: string;
  alt: string;
  position?: string;
  className?: string;
  /** How far the photo drifts relative to scroll (0 = fixed to the page). */
  speed?: number;
};

/** A full-bleed photo that drifts slowly as you scroll past it, driven by Lenis. */
export default function ParallaxImage({ src, alt, position = "50% 50%", className = "", speed = 0.18 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const onScroll = ({ scroll }: { scroll: number }) => {
      if (ref.current && scroll < window.innerHeight * 1.2) {
        ref.current.style.transform = `translate3d(0, ${scroll * speed}px, 0)`;
      }
    };
    lenis.on("scroll", onScroll);
    return () => lenis.off("scroll", onScroll);
  }, [lenis, speed]);

  return (
    <div ref={ref} className={className} aria-hidden={alt ? undefined : true}>
      <Image src={src} alt={alt} fill priority sizes="100vw" quality={70} style={{ objectFit: "cover", objectPosition: position }} />
    </div>
  );
}
