import Image from "next/image";
import type { CSSProperties } from "react";
import { beyond, person, projects, worksIntro, type Project } from "@/lib/content";
import { Arrow } from "./Arrow";
import { Clip } from "./Clip";
import { SiteLink } from "./SiteLink";
import { Words } from "./Words";

function hostOf(href: string) {
  const m = href.match(/https?:\/\/(?:www\.)?([^/]+)/);
  return m ? m[1] : href;
}

// A screenshot of the live site set on the project's own colour, bleeding off the tile. A clip
// shows its whole window instead, centred, so none of the recording is cut off.
function ShotArt({ project, src, bg }: { project: Project; src: string; bg: string }) {
  return (
    <div className="absolute inset-0" style={{ background: bg }}>
      <div
        className={`absolute transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:-translate-y-[3%] ${
          project.art.clip ? "inset-x-[5%] top-[9%]" : "left-[9%] top-[12%] w-[136%]"
        }`}
        data-speed="-0.05"
      >
        <div className="overflow-hidden rounded-[6px] bg-[#f7f1e5] shadow-[0_34px_60px_-24px_rgba(20,28,48,.55)] ring-1 ring-black/10">
          <div className="flex h-[22px] items-center gap-[5px] border-b border-black/10 bg-[#f7f1e5] px-2.5">
            <span className="size-[7px] rounded-full bg-black/15" />
            <span className="size-[7px] rounded-full bg-black/15" />
            <span className="size-[7px] rounded-full bg-black/15" />
            <span className="ml-3 truncate font-sans text-[10px] lowercase tracking-normal text-black/50">
              {project.bar ?? hostOf(project.href)}
            </span>
          </div>
          {project.art.clip ? (
            <Clip src={project.art.clip} poster={src} label={`${project.name} website, playing`} />
          ) : (
            <Image
              src={src}
              alt={`${project.name} screenshot`}
              width={1600}
              height={1000}
              sizes="(max-width: 767px) 120vw, 40vw"
              className="block h-auto w-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}

// A device scene (the laptop) that fills the whole tile, with the site playing on its screen.
function SceneArt({ project }: { project: Project }) {
  const { src, bg, clip } = project.art;
  if (!clip) return null;
  return (
    <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-[1.03]" style={{ background: bg }}>
      <Clip src={clip} poster={src} label={`${project.name} website playing on a laptop`} className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}

// Tall tiles show the mobile site in a whole phone, centred in the tile. The screenshots carry
// their own status bar, so the camera cutout never covers the site's header.
function PhoneArt({ project, src, bg }: { project: Project; src: string; bg: string }) {
  return (
    <div className="absolute inset-0" style={{ background: bg }}>
      <div className="absolute inset-0 grid place-items-center">
      <div className="w-[51%]" data-speed="-0.03">
        <div className="rounded-[clamp(1.6rem,2.7cqw,2.8rem)] bg-[#0b0d0c] p-[3.6%] shadow-[0_40px_70px_-30px_rgba(20,28,48,.7)] transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:-translate-y-[3%]">
          <div className="relative overflow-hidden rounded-[clamp(1.3rem,2.25cqw,2.35rem)] bg-white">
            <Image
              src={src}
              alt={`${project.name} on a phone`}
              width={720}
              height={1496}
              sizes="(max-width: 767px) 60vw, 18vw"
              className="block h-auto w-full"
            />
            <span className="absolute left-1/2 top-[1.5%] h-[2.7%] w-[28%] -translate-x-1/2 rounded-full bg-[#0b0d0c]" />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

function Tile({ project, ratio, delay, tall = false }: { project: Project; ratio: string; delay: number; tall?: boolean }) {
  const { art } = project;
  const external = project.href.startsWith("http");
  return (
    <a
      href={project.href}
      target={external ? "_blank" : undefined}
      rel="noopener"
      className="group block"
      aria-label={`${project.name}: ${project.linkLabel.toLowerCase()}`}
    >
      <div data-reveal="curtain" style={{ "--d": `${delay}ms` } as CSSProperties}>
        <div className="curtain relative overflow-hidden" style={{ aspectRatio: ratio }}>
          {art.scene ? (
            <SceneArt project={project} />
          ) : tall && art.phone ? (
            <PhoneArt project={project} src={art.phone} bg={art.bg} />
          ) : (
            <ShotArt project={project} src={art.src} bg={art.bg} />
          )}
        </div>
      </div>
      <div className="mt-5" data-reveal="up">
        <h3 className="display text-[clamp(26px,2.4vw,38px)] text-ink">{project.name}</h3>
        <p className="mt-2 max-w-[44ch] text-[13px] leading-relaxed text-mute">{project.blurb}</p>
        <p className="caps mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-ink">
            {project.linkLabel} <Arrow />
          </span>
          <span className="rounded-full bg-navy px-2.5 py-1 leading-none text-paper">{project.kind}</span>
        </p>
      </div>
    </a>
  );
}

export function Works() {
  const byName = (n: string) => projects.find((p) => p.name === n)!;
  const col1 = ["Aeva Chemicals", "ZootechX CRM"].map(byName);
  const col2 = ["D J Impex", "Sohnpatra", "Jewelrex AI Studio"].map(byName);
  const col3 = ["Hiring automation", "Reflex Realty CRM"].map(byName);

  return (
    <section id="works" className="container-x scroll-mt-[var(--header-h)] pb-[clamp(80px,10vw,160px)] pt-[clamp(72px,9vw,150px)]">
      <div className="cq">
        <div className="grid gap-y-16 md:grid-cols-[27.5fr_30.2fr_27.5fr] md:gap-x-[7.3cqw]">
          <div className="flex flex-col gap-[clamp(48px,6cqw,96px)]">
            <h2 className="display text-[clamp(84px,12.4cqw,220px)] text-navy" data-reveal="words">
              <Words text="Works" />
            </h2>
            <p className="caps -mt-5 max-w-[34ch] text-[13px] text-ink md:hidden" data-reveal="up">
              {worksIntro}
            </p>
            {col1.map((p, i) => (
              <Tile key={p.name} project={p} ratio="4 / 3.3" delay={i * 60} />
            ))}
          </div>

          <div className="flex flex-col gap-[clamp(48px,6cqw,96px)]">
            {col2.map((p, i) => (
              <Tile key={p.name} project={p} ratio={p.art.scene ? "4 / 3" : p.art.phone ? "3 / 3.9" : "4 / 3.3"} delay={80 + i * 60} tall />
            ))}
            {person.github ? (
              <div data-reveal="up">
                <SiteLink href="/github" className="pill">
                  My GitHub, in numbers <Arrow />
                </SiteLink>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-[clamp(48px,6cqw,96px)]">
            <p className="caps hidden max-w-[32ch] pt-[1cqw] text-ink md:block md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
              {worksIntro}
            </p>
            {col3.map((p, i) => (
              <Tile key={p.name} project={p} ratio="4 / 4" delay={160 + i * 60} />
            ))}
          </div>
        </div>

        <Beyond />
      </div>
    </section>
  );
}

// Everything without a public page to screenshot, as an index: two groups of rows.
function Beyond() {
  return (
    <div id="beyond" className="mt-[clamp(90px,10cqw,170px)] scroll-mt-[var(--header-h)] border-t border-ink pt-[clamp(56px,7cqw,120px)]">
      <div className="grid gap-y-10 md:grid-cols-[57.7fr_27.5fr] md:gap-x-[7.3cqw]">
        <div>
          <p className="caps text-[12px] text-navy" data-reveal="up">More than websites</p>
          <h2 className="display mt-3 text-[clamp(64px,9cqw,170px)] text-navy" data-reveal="words">
            <Words text="Beyond the browser" />
          </h2>
        </div>
        <p className="caps max-w-[32ch] self-end text-[13px] text-ink md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
          {beyond.lead}
        </p>
      </div>

      <div className="mt-[clamp(48px,6cqw,96px)] grid gap-y-16 md:grid-cols-2 md:gap-x-[7.3cqw]">
        {beyond.groups.map((g) => (
          <section key={g.title} data-reveal="up">
            <h3 className="caps flex items-baseline justify-between border-b border-ink pb-3 text-[12px] text-navy">
              {g.title}
              <span className="text-mute">{String(g.items.length).padStart(2, "0")}</span>
            </h3>
            <ul>
              {g.items.map((it) => (
                <li key={it.name} className="border-b border-line">
                  <div className="group py-5">
                      <h4 className="display text-[clamp(22px,1.9vw,30px)] text-ink transition-colors duration-300 group-hover:text-navy">
                        {it.name}
                      </h4>
                      <p className="mt-1.5 max-w-[56ch] text-[13px] leading-relaxed text-mute">{it.text}</p>
                      <p className="caps mt-2.5 text-[11px] text-ink">{it.stack.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

