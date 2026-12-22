import Image from "next/image";
import type { CSSProperties } from "react";
import { stack } from "@/lib/content";
import { Words } from "./Words";

// Photo and text positions follow the reference's "Workstation" panel, in percent of the
// panel width. On phones the panel becomes a simple flow.
const photos = [
  { src: "/img/ws-topdown.webp", alt: "Laptop and keyboard on a white desk, from above", l: 29.2, t: 7, w: 18.7, ratio: "120 / 140", speed: 0.1 },
  { src: "/img/ws-keyboard.webp", alt: "Mechanical keyboard, tablet and monitor on a desk", l: 75.4, t: 8.3, w: 18.7, ratio: "120 / 144", speed: -0.06 },
  { src: "/img/ws-code.webp", alt: "MacBook showing code on a white table", l: 5.1, t: 38.7, w: 18.4, ratio: "118 / 140", speed: -0.1 },
  { src: "/img/ws-typing.webp", alt: "Hands typing on a laptop with code on screen", l: 53.8, t: 38.2, w: 18.4, ratio: "118 / 143", speed: 0.08 },
];

const notes = [
  { group: stack[0], l: 3.7, t: 7.8, w: 17.5 },
  { group: stack[1], l: 52.6, t: 7.8, w: 17.5 },
  { group: stack[2], l: 76.2, t: 47.5, w: 19.5 },
];

const pos = (l: number, t: number, w?: number) =>
  ({ "--l": l, "--t": t, "--w": w ?? "auto" }) as CSSProperties;

export function Workstation() {
  const drivers = stack[3];
  return (
    <section id="workstation" className="px-[var(--gutter)] pb-[clamp(90px,10vw,170px)]">
      <div className="panel ws relative overflow-hidden">
        <h2 className="ws-word display text-navy" data-reveal="words" data-ws-x="1">
          <Words text="Workstation" />
        </h2>

        {photos.map((p, i) => (
          <div key={p.src} className="ws-item ws-photo" style={pos(p.l, p.t, p.w)}>
            <div data-speed={p.speed}>
              <div data-reveal="curtain" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
                <div className="curtain photo relative overflow-hidden shadow-[0_24px_50px_-28px_rgba(20,28,48,.6)]" style={{ "--ratio": p.ratio } as CSSProperties}>
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 767px) 45vw, 20vw" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        ))}

        {notes.map(({ group, l, t, w }) => (
          <div key={group.title} className="ws-item ws-note" style={pos(l, t, w)} data-reveal="up">
            <p className="caps text-mute">{group.title}</p>
            <p className="caps mt-1.5 text-ink">{group.items.join(", ")}.</p>
          </div>
        ))}

        <div className="ws-item ws-note" style={pos(28.5, 49.2, 21)} data-reveal="up">
          <h3 className="display text-[clamp(26px,2.3cqw,38px)] text-ink">{drivers.title}</h3>
          <span className="mt-2 block h-px w-12 bg-ink/40" />
          <p className="caps mt-3 text-ink">{drivers.items.join(", ")}.</p>
        </div>
      </div>
    </section>
  );
}
