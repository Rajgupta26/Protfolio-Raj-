"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Day, GitHubSummary } from "@/lib/github";

// GitHub's contribution calendar in the site's colours. Hovering a day updates the readout
// line above the graph instead of floating a tooltip.
const LEVELS = ["#dccdb3", "#b3b1b2", "#838a9b", "#515b75", "#1f2a44"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmt = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

// Rebuilds the week columns from the compact calendar the server sends.
function decode(cal: GitHubSummary["calendars"][number]): (Day | null)[][] {
  const t0 = Date.parse(`${cal.start}T00:00:00Z`);
  const weeks: (Day | null)[][] = [];
  let c = 0;
  for (let i = 0; i < cal.levels.length; i++) {
    if (i % 7 === 0) weeks.push([]);
    const ch = cal.levels[i];
    weeks[weeks.length - 1].push(
      ch === "." ? null : { date: new Date(t0 + i * 86_400_000).toISOString().slice(0, 10), count: cal.counts[c++], level: +ch },
    );
  }
  return weeks;
}

function monthLabels(weeks: (Day | null)[][]) {
  // A label sits on the first week that contains the 1st of a month.
  return weeks.map((week) => {
    const first = week.find((d) => d && d.date.endsWith("-01"));
    return first ? MONTHS[+first.date.slice(5, 7) - 1] : "";
  });
}

export function ContributionGraph({ calendars }: { calendars: GitHubSummary["calendars"] }) {
  const [active, setActive] = useState(calendars[0]?.id ?? "last");
  const [hover, setHover] = useState<Day | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const cal = calendars.find((c) => c.id === active) ?? calendars[0];
  const weeks = useMemo(() => decode(cal), [cal]);
  const labels = monthLabels(weeks);
  const best = weeks.flat().reduce<Day | null>((a, d) => (d && (!a || d.count > a.count) ? d : a), null);

  // On narrow screens, start at the most recent weeks.
  useEffect(() => {
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth;
  }, [active]);

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div role="tablist" aria-label="Contribution period" className="flex flex-wrap gap-2">
          {calendars.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={c.id === active}
              onClick={() => {
                setActive(c.id);
                setHover(null);
              }}
              className={`caps rounded-full border px-4 py-2 text-[12px] leading-none transition-colors duration-300 ${
                c.id === active ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink hover:border-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <p className="min-h-[1.5em] text-[15px] text-ink/80" aria-live="polite">
          {hover ? (
            <>
              <strong className="font-semibold text-ink">
                {hover.count} contribution{hover.count === 1 ? "" : "s"}
              </strong>{" "}
              on {fmt(hover.date)}
            </>
          ) : (
            <>
              <strong className="font-semibold text-ink">{cal.total.toLocaleString("en-US")} contributions</strong>
              {best && best.count > 0 ? <> · best day {fmt(best.date)} with {best.count}</> : null}
            </>
          )}
        </p>
      </div>

      <div ref={scroller} data-lenis-prevent className="hide-scrollbar mt-6 overflow-x-auto pb-2">
        <div
          role="img"
          aria-label={`${cal.total} contributions, ${cal.label.toLowerCase()}`}
          className="inline-grid gap-y-[5px]"
          style={{
            // Cells fill the section width on desktop and stay tappable (11px) on phones.
            ["--cell" as string]: `clamp(11px, calc((100cqw - 34px - ${weeks.length} * 4px) / ${weeks.length}), 24px)`,
            gridTemplateColumns: `34px repeat(${weeks.length}, var(--cell))`,
            columnGap: "4px",
          }}
        >
          <span className="sticky left-0 z-[1] bg-paper" />
          {labels.map((l, i) => (
            <span key={i} className="caps h-4 overflow-visible whitespace-nowrap text-[10px] text-mute">
              {l}
            </span>
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((row) => (
            <Row key={row} row={row} weeks={weeks} onHover={setHover} />
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2 text-[12px] text-mute">
        Less
        {LEVELS.map((c) => (
          <span key={c} className="size-[12px]" style={{ background: c }} />
        ))}
        More
      </div>
    </div>
  );
}

function Row({ row, weeks, onHover }: { row: number; weeks: (Day | null)[][]; onHover: (d: Day | null) => void }) {
  return (
    <>
      <span className="caps sticky left-0 z-[1] flex items-center bg-paper pl-[3px] text-[10px] leading-none text-mute">
        {row === 1 ? "Mon" : row === 3 ? "Wed" : row === 5 ? "Fri" : ""}
      </span>
      {weeks.map((week, i) => {
        const d = week[row];
        if (!d) return <span key={i} className="aspect-square" />;
        return (
          <span
            key={i}
            className="aspect-square transition-transform duration-150 hover:scale-125"
            style={{ background: LEVELS[Math.min(4, Math.max(0, d.level))] }}
            onMouseEnter={() => onHover(d)}
            onMouseLeave={() => onHover(null)}
          />
        );
      })}
    </>
  );
}
