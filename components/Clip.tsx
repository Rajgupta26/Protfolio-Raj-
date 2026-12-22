// A silent, looping recording of a live site. The page script in app/layout.tsx attaches the poster
// and file when the clip is near, and plays it while it is in view, so it works before the site's
// own scripts have loaded.
export function Clip({ src, poster, label, className = "block h-auto w-full" }: { src: string; poster: string; label: string; className?: string }) {
  return (
    <video
      data-clip={src}
      data-poster={poster}
      aria-label={label}
      width={1160}
      height={800}
      muted
      loop
      playsInline
      preload="auto"
      suppressHydrationWarning
      className={className}
    />
  );
}
