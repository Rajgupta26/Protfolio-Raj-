import type { CSSProperties } from "react";
import {
  SIG_OUTLINE,
  SIG_STROKES,
  SIG_UNDERLINE,
  SIG_VIEWBOX,
  SIG_WRITE_END,
} from "./signature-data";

// The signature splash. The ink is the traced logo lettering, revealed through a mask of
// pen strokes that draw in writing order; then a green flourish underlines it. Timing and
// the exit (the signature flying into the header logo) are driven by the inline script in app/layout.tsx, so they work before React hydrates. Hidden unless
// <html> has .is-splash.
export function Splash() {
  const [x, y, w, h] = SIG_VIEWBOX;
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-bg" />
      <svg className="splash-sig" viewBox={SIG_VIEWBOX.join(" ")} fill="none">
        <defs>
          <mask id="sig-mask" maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
            {SIG_STROKES.map((s, i) => (
              <path
                key={i}
                className="sig-stroke"
                d={s.d}
                pathLength={1}
                stroke="#fff"
                strokeWidth={s.w}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ "--sd": `${s.delay}s`, "--sl": `${s.dur}s` } as CSSProperties}
              />
            ))}
          </mask>
        </defs>
        <g mask="url(#sig-mask)">
          <g fill="var(--ink)">
            {SIG_OUTLINE.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </g>
        <path
          className="sig-underline"
          d={SIG_UNDERLINE}
          pathLength={1}
          stroke="var(--green)"
          strokeWidth="11"
          strokeLinecap="round"
          style={{ "--sd": `${SIG_WRITE_END + 0.05}s` } as CSSProperties}
        />
      </svg>
    </div>
  );
}
