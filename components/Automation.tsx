import Image from "next/image";
import type { CSSProperties } from "react";
import { automation } from "@/lib/content";
import { Timeline } from "./Timeline";
import { Words } from "./Words";

// The hiring-automation case study: the dashboard, what it is made of, and the process as a
// timeline that fills in on scroll. The project is private, so nothing here links out.
export function Automation() {
  return (
    <section id="automation" className="container-x scroll-mt-[var(--header-h)] pb-[clamp(90px,10vw,170px)]">
      <div className="cq">
        <div className="grid gap-y-10 border-t border-ink pt-[clamp(56px,7cqw,120px)] md:grid-cols-[57.7fr_27.5fr] md:gap-x-[7.3cqw]">
          <div>
            <p className="caps text-[12px] text-green" data-reveal="up">{automation.eyebrow}</p>
            <h2 className="display mt-3 text-[clamp(64px,9cqw,170px)] text-green" data-reveal="words">
              <Words text={automation.title} />
            </h2>
          </div>
          <p className="caps max-w-[32ch] self-end text-[13px] text-ink md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
            {automation.lead}
          </p>
        </div>

        <div className="mt-[clamp(40px,5cqw,80px)]" data-reveal="curtain">
          <div className="curtain relative aspect-[4/3.4] overflow-hidden bg-[#7f9fd0] md:aspect-[2/1]">
            <div className="absolute left-[7%] top-[12%] w-[150%] md:left-[9%] md:top-[11%] md:w-[82%]" data-speed="-0.05">
              <div className="overflow-hidden rounded-[8px] bg-white shadow-[0_34px_60px_-24px_rgba(8,22,18,.55)] ring-1 ring-black/10">
                <Image
                  src={automation.shot}
                  alt={automation.shotAlt}
                  width={2000}
                  height={1133}
                  sizes="(max-width: 767px) 150vw, 82vw"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[clamp(32px,4cqw,64px)] grid border-t border-ink md:grid-cols-3">
          {automation.parts.map((p, i) => (
            <article
              key={p.title}
              className="border-b border-line py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              data-reveal="up"
              style={{ "--d": `${i * 90}ms` } as CSSProperties}
            >
              <h3 className="display text-[clamp(34px,3.4cqw,56px)] text-ink">{p.title}</h3>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-ink/80">{p.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-[clamp(56px,6cqw,110px)] border-t border-ink">
          <Timeline
            label="How the hiring automation works, step by step"
            entries={automation.steps.map((s, i) => ({
              key: s.title,
              when: `Step ${String(i + 1).padStart(2, "0")}`,
              role: s.title,
              org: s.tag,
              points: s.points,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
