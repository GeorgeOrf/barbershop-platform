"use client";

import { useEffect, useRef } from "react";

const SPEED = 0.5; // pixels moved per pixel scrolled
const COPIES = 4;

export default function Tagline() {
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const top = topRef.current;
      const bottom = bottomRef.current;
      if (!top || !bottom) return;

      const wordWidth = (top.firstElementChild as HTMLElement).offsetWidth;
      const offset = (window.scrollY * SPEED) % wordWidth;

      top.style.transform = `translate3d(${-offset}px, 0, 0)`; // moves left
      bottom.style.transform = `translate3d(${offset - wordWidth}px, 0, 0)`; // moves right
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  const words = Array.from({ length: COPIES }, (_, i) => (
    <span
      key={i}
      className="pr-[0.25em] text-[clamp(5rem,20vw,16rem)] font-black uppercase leading-none"
    >
      Barberholic
    </span>
  ));

  return (
    <div aria-hidden="true" className="select-none overflow-hidden bg-white py-8 text-black">
      <div ref={topRef} className="flex w-max whitespace-nowrap will-change-transform">
        {words}
      </div>
      <div ref={bottomRef} className="flex w-max whitespace-nowrap will-change-transform">
        {words}
      </div>
    </div>
  );
}