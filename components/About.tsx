import { about, education, experience, type Entry } from "@/lib/content";
import { Timeline, type TimelineEntry } from "./Timeline";
import { Words } from "./Words";

export function About() {
  return (
    <section id="about" className="container-x scroll-mt-[var(--header-h)] pb-[clamp(80px,9vw,150px)]">
      <div className="cq">
        <h2 className="display text-[clamp(72px,12.4cqw,220px)] text-navy" data-reveal="words">
          <Words text="About me" />
        </h2>
        <div className="mt-[clamp(28px,4cqw,64px)] md:pl-[25.7%]">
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
