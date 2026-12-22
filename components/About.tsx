import Image from "next/image";
import type { CSSProperties } from "react";
import { about, education, experience, type Entry } from "@/lib/content";
import { Arrow } from "./Arrow";
import { Timeline, type TimelineEntry } from "./Timeline";
import { Words } from "./Words";

// Positions copied from the reference collage, in percent of the section width (cqw).
// `o` is the stacking order on phones, where the collage becomes a two-column flow.
type Box = { left: number; top: number; width?: number; o: number; span?: boolean };
const at = (b: Box) =>
  ({
    "--l": b.left,
    "--t": b.top,
    "--w": b.width ?? "auto",
    "--o": b.o,
    gridColumn: b.span ? "1 / -1" : undefined,
  }) as CSSProperties;

function Render({ src, ratio, box, speed, delay = 0 }: { src: string; ratio: string; box: Box; speed: number; delay?: number }) {
  return (
    <div className="collage-item" style={at(box)}>
      <div data-speed={speed}>
        <div data-reveal="curtain" style={{ "--d": `${delay}ms` } as CSSProperties}>
          <div className="curtain photo relative overflow-hidden bg-[#dccdb3]" style={{ "--ratio": ratio } as CSSProperties}>
            <Image src={src} alt="" fill sizes="(max-width: 767px) 50vw, 26vw" className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="container-x scroll-mt-[var(--header-h)] pb-[clamp(80px,9vw,150px)]">
      <div className="cq">
        <div className="collage">
          <h2 className="sr-only">Passionate about development</h2>

          <p className="collage-item display text-navy collage-h" style={at({ left: 16.4, top: 0, o: 1, span: true })} data-reveal="words" aria-hidden="true">
            <Words text="Passionate" />
          </p>

          <Render src="/img/cube-glass-navy.webp" ratio="1.49" box={{ left: 54, top: 0.4, width: 18, o: 4 }} speed={0.04} />

          <p className="collage-item caps collage-txt" style={at({ left: 76.4, top: 2.2, width: 20.6, o: 3, span: true })} data-reveal="up">
            {about.craft}
          </p>

          <Render src="/img/cube-crop-navy.webp" ratio="0.86" box={{ left: 0, top: 19.8, width: 22.3, o: 5 }} speed={-0.06} delay={80} />

          <p className="collage-item display text-navy collage-h" style={at({ left: 31.5, top: 12.9, o: 2, span: true })} data-reveal="words" aria-hidden="true">
            <Words text="About development" start={1} />
          </p>

          <div className="collage-item" style={at({ left: 25.7, top: 33.6, width: 20.5, o: 6 })} data-reveal="up">
            <h3 className="display text-[clamp(26px,2.3cqw,36px)] text-ink">Work experience</h3>
            <span className="mt-2 block h-px w-12 bg-ink/40" />
            <p className="caps collage-txt mt-3">{about.experienceTeaser}</p>
          </div>

          <Render src="/img/cube-navy.webp" ratio="1" box={{ left: 49, top: 27.2, width: 25.7, o: 7 }} speed={0.04} delay={140} />

          <div className="collage-item" style={at({ left: 78.4, top: 33, width: 19, o: 8, span: true })} data-reveal="up">
            <p className="caps collage-txt">{about.beyond}</p>
            <a href="#experience" className="pill mt-5">
              View all <Arrow />
            </a>
          </div>
        </div>

        <div className="mt-[clamp(72px,9cqw,150px)] grid gap-8 md:grid-cols-[25.7fr_74.3fr]">
          <p className="caps text-[12px] text-mute" data-reveal="up">
            About me
          </p>
          <div className="max-w-[60ch] space-y-6 text-[clamp(17px,1.5cqw,22px)] leading-[1.5] text-ink" data-reveal="up">
            <p>{about.statement}</p>
            <p className="text-mute">{about.offline}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const toTimeline = (list: Entry[]): TimelineEntry[] => list.map((e) => ({ key: e.role + e.org, ...e }));

  return (
    <section id="experience" className="container-x scroll-mt-[var(--header-h)] pb-[clamp(90px,10vw,170px)]">
      <div className="cq">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display text-[clamp(72px,12.4cqw,220px)] text-navy" data-reveal="words">
            <Words text="Experience" />
          </h2>
          <p className="caps max-w-[30ch] text-[13px] md:mb-[1cqw] md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
            Three internships across full-stack development, SEO and automation.
          </p>
        </div>

        <div className="mt-[clamp(32px,4cqw,64px)] border-t border-ink">
          <Timeline entries={toTimeline(experience)} label="Internships, oldest first" />
        </div>

        <div className="mt-[clamp(72px,8cqw,140px)] flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display text-[clamp(56px,7.4cqw,132px)] text-navy" data-reveal="words">
            <Words text="Education" />
          </h2>
          <p className="caps max-w-[30ch] text-[13px] md:mb-[0.6cqw] md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
            Four years of Information Technology in Mumbai.
          </p>
        </div>

        <div className="mt-[clamp(32px,4cqw,64px)] border-t border-ink">
          <Timeline entries={toTimeline(education)} label="Education" />
        </div>
      </div>
    </section>
  );
}
