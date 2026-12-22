import type { Day } from "@/lib/github";

// Small, data-true charts for the "best moments" records. Plain SVG, server-rendered.
const GREEN = "var(--green)";
const MUTED = "#d9d4c4";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function StreakStrip({ counts }: { counts: number[] }) {
  const max = Math.max(1, ...counts);
  const w = 600;
  const h = 80;
  const step = w / counts.length;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-20 w-full" aria-hidden="true">
      {counts.map((c, i) => {
        const bh = Math.max(2, (c / max) * (h - 4));
        return <rect key={i} x={i * step} y={h - bh} width={Math.max(1, step - 0.6)} height={bh} fill={GREEN} opacity={0.35 + 0.65 * (c / max)} />;
      })}
    </svg>
  );
}

export function BestWeek({ week, best }: { week: Day[]; best: string }) {
  const max = Math.max(1, ...week.map((d) => d.count));
  return (
    <div className="flex h-20 items-end gap-2" aria-hidden="true">
      {week.map((d) => {
        const dow = new Date(`${d.date}T00:00:00Z`).getUTCDay();
        return (
          <div key={d.date} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className="w-full"
              style={{ height: `${Math.max(4, (d.count / max) * 60)}px`, background: d.date === best ? GREEN : MUTED }}
            />
            <span className={`caps text-[9px] leading-none ${d.date === best ? "text-green" : "text-mute"}`}>{DAYS[dow]}</span>
          </div>
        );
      })}
    </div>
  );
}

export function MonthBars({ months, busiest }: { months: { key: string; total: number }[]; busiest: string }) {
  const max = Math.max(1, ...months.map((m) => m.total));
  return (
    <div aria-hidden="true">
      <div className="flex h-[62px] items-end gap-[3px]">
        {months.map((m) => (
          <div
            key={m.key}
            className="flex-1"
            style={{ height: `${Math.max(3, (m.total / max) * 62)}px`, background: m.key === busiest ? GREEN : MUTED }}
          />
        ))}
      </div>
      <div className="caps mt-1.5 flex justify-between text-[9px] text-mute">
        <span>{label(months[0]?.key)}</span>
        <span>{label(months[months.length - 1]?.key)}</span>
      </div>
    </div>
  );
}

function label(key?: string) {
  if (!key) return "";
  return `${MONTHS[+key.slice(5, 7) - 1]} ${key.slice(0, 4)}`;
}
