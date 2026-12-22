"use client";

import { useEffect, useRef } from "react";

// A silent, looping recording of a live site. It starts from the beginning when it scrolls into
// view and pauses when it leaves; with reduced motion it stays on the poster.
export function Clip({ src, poster, label, className = "block h-auto w-full" }: { src: string; poster: string; label: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.currentTime = 0;
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={video}
      src={src}
      poster={poster}
      aria-label={label}
      width={1160}
      height={800}
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    />
  );
}
