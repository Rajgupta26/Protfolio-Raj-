"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type TimelineEntry = {
  key: string;
  start?: string; // YYYY or YYYY-MM, for the year markers
  when: string;
  role: string;
  org: string;
  current?: boolean;
  tag?: string;
  points: string[];
  extra?: ReactNode;
};

// A vertical timeline, in the order given. A year marker appears whenever a dated entry
// starts a new year. The green line fills in as the section scrolls past
// 60% of the viewport, and each node lights up when the line reaches it.
export function Timeline({ entries, label }: { entries: TimelineEntry[]; label: string }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fill = el.querySelector<HTMLElement>("[data-fill]");
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-node]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const reach = Math.min(Math.max(window.innerHeight * 0.6 - box.top, 0), box.height);
      if (fill) fill.style.height = `${reach}px`;
      for (const n of nodes) n.toggleAttribute("data-on", n.getBoundingClientRect().top - box.top <= reach);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol ref={root} className="timeline" aria-label={label}>
      <span aria-hidden="true" className="tl-line" />
      <span aria-hidden="true" className="tl-fill" data-fill />
      {entries.map((e, i) => {
        const year = e.start?.slice(0, 4);
        const newYear = year !== undefined && !entries.slice(0, i).some((p) => p.start?.startsWith(year));
        return (
          <li key={e.key} className="group">
            {newYear ? (
              <div className="tl-row tl-year-row" data-reveal="up">
                <p className="tl-year display text-green">{year}</p>
                <span aria-hidden="true" className="tl-node tl-node-year" data-node />
              </div>
            ) : null}
            <div className="tl-row" data-reveal="up" style={{ "--d": "60ms" } as CSSProperties}>
              <div className="tl-when caps text-[12px] text-mute">
                <span>{e.when}</span>
                {e.current ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green px-2.5 py-1 leading-none text-sand">
                    <span className="size-1.5 animate-pulse rounded-full bg-sand" aria-hidden="true" />
                    Now
                  </span>
                ) : null}
                {e.tag ? <span className="rounded-full border border-green/40 px-2.5 py-1 leading-none text-green">{e.tag}</span> : null}
              </div>
              <span aria-hidden="true" className="tl-node" data-node data-current={e.current ? "" : undefined} />
              <div className="tl-body">
                <h3 className="display text-[clamp(34px,3.6cqw,60px)] text-ink transition-transform duration-500 md:group-hover:translate-x-2">
                  {e.role}
                </h3>
                <p className="caps mt-2 text-[12px] text-green">{e.org}</p>
                <ul className="mt-4 max-w-[62ch] space-y-2 text-[15px] leading-relaxed text-ink/80">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {e.extra ? <div className="mt-5">{e.extra}</div> : null}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
