"use client";

import { useEffect, useRef } from "react";

// A silent, looping recording of a live site. The file is only fetched when the clip is getting
// close (phones get the lighter "-m" version), starts from the beginning when it scrolls into
// view and pauses when it leaves. With reduced motion it stays on the poster.
export function Clip({ src, poster, label, className = "block h-auto w-full" }: { src: string; poster: string; label: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const phone = window.matchMedia("(max-width: 767px)").matches;
    let inView = false;
    // Both observers can fire in either order, and giving a video its file cancels a play() that
    // came first. So whoever needs the file attaches it, and it is attached only once.
    const attach = () => {
      if (!v.getAttribute("src")) v.src = phone ? src.replace(/\.mp4$/, "-m.mp4") : src;
    };
    const resume = () => {
      if (inView && v.paused) v.play().catch(() => {});
    };
    const load = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        load.disconnect();
        attach();
      },
      { rootMargin: "700px 0px" },
    );
    const play = new IntersectionObserver(
      (entries) => {
        inView = entries[entries.length - 1].isIntersecting;
        if (!inView) return v.pause();
        attach();
        if (v.currentTime) v.currentTime = 0;
        resume();
      },
      { threshold: 0.3 },
    );
    load.observe(v);
    play.observe(v);
    v.addEventListener("canplay", resume);
    return () => {
      load.disconnect();
      play.disconnect();
      v.removeEventListener("canplay", resume);
    };
  }, [src]);

  return (
    <video
      ref={video}
      poster={poster}
      aria-label={label}
      width={1160}
      height={800}
      muted
      loop
      playsInline
      preload="auto"
      className={className}
    />
  );
}
