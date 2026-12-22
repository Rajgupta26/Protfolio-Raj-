"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { person } from "@/lib/content";
import { Arrow } from "./Arrow";
import { SiteLink } from "./SiteLink";
import { SIG_OUTLINE, SIG_STROKES, SIG_VIEWBOX } from "./signature-data";

// Two signature lines, like the last page of an agreement. Raj's side writes itself when it
// scrolls in (the same pen strokes as the splash); the visitor's side is a pad they can sign.
export function Autographs() {
  const [x, y, w, h] = SIG_VIEWBOX;
  return (
    <div className="grid gap-x-[6cqw] gap-y-10 md:grid-cols-2">
      <div>
        <div className="sign-line">
          <svg
            data-reveal="sign"
            className="autograph"
            viewBox={SIG_VIEWBOX.join(" ")}
            role="img"
            aria-label={`Signed, ${person.name}`}
            fill="none"
          >
            <defs>
              <mask id="autograph-mask" maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
                {SIG_STROKES.map((s, i) => (
                  <path
                    key={i}
                    className="autograph-stroke"
                    d={s.d}
                    pathLength={1}
                    stroke="#fff"
                    strokeWidth={s.w}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ "--sd": `${s.delay * 1.5}s`, "--sl": `${s.dur * 1.5}s` } as CSSProperties}
                  />
                ))}
              </mask>
            </defs>
            <g mask="url(#autograph-mask)" fill="currentColor">
              {SIG_OUTLINE.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </svg>
        </div>
        <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-paper/80">
          {person.name}, full-stack developer in Mumbai and {person.now.role.toLowerCase()} at {person.now.org}
        </p>
      </div>
      <Pad />
    </div>
  );
}

// Points are stored as fractions of the pad, so a signature survives a resize.
type Point = { x: number; y: number; w: number };

function Pad() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Point[][]>([]);
  const drawing = useRef(false);
  const [signed, setSigned] = useState(false);

  const paint = () => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = c.clientWidth;
    const H = c.clientHeight;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) {
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    g.lineCap = g.lineJoin = "round";
    g.strokeStyle = g.fillStyle = getComputedStyle(c).color;
    for (const s of strokes.current) {
      if (s.length === 1) {
        g.beginPath();
        g.arc(s[0].x * W, s[0].y * H, 2.4, 0, 7);
        g.fill();
      }
      // Curves through the midpoints, each as thick as the pen was slow.
      for (let i = 1; i < s.length; i++) {
        const a = s[Math.max(0, i - 2)];
        const b = s[i - 1];
        const d = s[i];
        g.beginPath();
        g.lineWidth = d.w;
        g.moveTo(((a.x + b.x) / 2) * W, ((a.y + b.y) / 2) * H);
        g.quadraticCurveTo(b.x * W, b.y * H, ((b.x + d.x) / 2) * W, ((b.y + d.y) / 2) * H);
        g.stroke();
      }
    }
  };

  useEffect(() => {
    if (!canvas.current) return;
    const ro = new ResizeObserver(paint);
    ro.observe(canvas.current);
    return () => ro.disconnect();
  }, []);

  const add = (e: { clientX: number; clientY: number }, box: DOMRect) => {
    const s = strokes.current[strokes.current.length - 1];
    const p = { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
    const last = s[s.length - 1];
    const dist = last ? Math.hypot((p.x - last.x) * box.width, (p.y - last.y) * box.height) : 0;
    if (last && dist < 1.5) return;
    const target = Math.max(1.8, 6 - dist * 0.16);
    s.push({ ...p, w: last ? last.w + (target - last.w) * 0.3 : 4 });
  };

  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    strokes.current.push([]);
    add(e, e.currentTarget.getBoundingClientRect());
    setSigned(true);
    paint();
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const all = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const p of all.length ? all : [e.nativeEvent]) add(p, box);
    paint();
  };
  const up = () => {
    drawing.current = false;
  };
  const clear = () => {
    strokes.current = [];
    setSigned(false);
    paint();
  };

  return (
    <div>
      <div className="sign-line">
        <span aria-hidden="true" className="sign-hint" data-signed={signed ? "" : undefined}>
          Sign here
        </span>
        <canvas
          ref={canvas}
          className="sign-pad"
          role="img"
          aria-label="A space to draw your signature, just for fun"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        />
        {signed ? (
          <button type="button" onClick={clear} className="sign-clear nav-link">
            Clear
          </button>
        ) : null}
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-paper/80" aria-live="polite">
        {signed ? "Signed on both sides. Now " : "You, with a finger or a mouse. Then "}
        <SiteLink href="/#contact-form" className="whitespace-nowrap text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
          send me the details <Arrow />
        </SiteLink>
      </p>
    </div>
  );
}

const clock = () =>
  new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date());
const everySecond = (tick: () => void) => {
  const t = setInterval(tick, 1000);
  return () => clearInterval(t);
};

// Raj's local time, so people know when calling makes sense. Empty until the page has loaded.
export function MumbaiTime() {
  const time = useSyncExternalStore(everySecond, clock, () => "");
  return <span className="text-paper/70">{time ? `${time} in Mumbai` : "\u00a0"}</span>;
}
