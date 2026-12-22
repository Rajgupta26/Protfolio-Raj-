import Image from "next/image";
import type { CSSProperties } from "react";
import { person, socials } from "@/lib/content";
import { Arrow } from "./Arrow";
import { Words } from "./Words";

// Translucent white bands that orbit the portrait, like the glass ribbon in the reference.
// The ring's back half sits behind the portrait, its front half and the swoosh in front.
function RibbonBack() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <g className="ribbon-drift">
        <g transform="rotate(-7 800 560)" fill="none" stroke="#fff" strokeLinecap="butt">
          <path className="ribbon-path" pathLength={1} d="M150 560 A650 150 0 0 1 1450 560" strokeWidth="62" strokeOpacity=".34" style={{ "--d": "0.4s" } as CSSProperties} />
          <path className="ribbon-path" pathLength={1} d="M150 532 A650 150 0 0 1 1450 532" strokeWidth="2" strokeOpacity=".8" style={{ "--d": "0.5s" } as CSSProperties} />
        </g>
      </g>
    </svg>
  );
}

function RibbonFront() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <g className="ribbon-drift">
        <g transform="rotate(-7 800 560)" fill="none" stroke="#fff" strokeLinecap="butt">
          <path className="ribbon-path" pathLength={1} d="M1450 560 A650 150 0 0 1 150 560" strokeWidth="62" strokeOpacity=".22" style={{ "--d": "0.9s" } as CSSProperties} />
          <path className="ribbon-path" pathLength={1} d="M1450 588 A650 150 0 0 1 150 588" strokeWidth="2" strokeOpacity=".75" style={{ "--d": "1s" } as CSSProperties} />
        </g>
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path className="ribbon-path" pathLength={1} d="M-60 1040 C 380 770, 660 900, 930 650 S 1310 300, 1680 250" strokeWidth="78" strokeOpacity=".24" style={{ "--d": "1.1s" } as CSSProperties} />
          <path className="ribbon-path" pathLength={1} d="M-60 1006 C 380 736, 660 866, 930 616 S 1310 266, 1680 216" strokeWidth="2" strokeOpacity=".7" style={{ "--d": "1.2s" } as CSSProperties} />
        </g>
      </g>
    </svg>
  );
}

function CodeGlyph() {
  return (
    <svg viewBox="0 0 200 164" className="h-auto w-full" aria-hidden="true">
      <g fill="none" stroke="var(--green)" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round">
        <path className="ribbon-path" pathLength={1} d="M58 36 14 82l44 46" style={{ "--d": "1.15s" } as CSSProperties} />
        <path className="ribbon-path" pathLength={1} d="M118 12 84 152" style={{ "--d": "1.3s" } as CSSProperties} />
        <path className="ribbon-path" pathLength={1} d="M142 36l44 46-44 46" style={{ "--d": "1.45s" } as CSSProperties} />
      </g>
    </svg>
  );
}

// The current role, linked to the company.
function NowLine({ className = "" }: { className?: string }) {
  return (
    <a
      href={person.now.href}
      target="_blank"
      rel="noopener"
      className={`group flex items-start gap-[0.7em] text-green ${className}`}
    >
      <span className="relative mt-[0.45em] inline-flex size-[0.55em] shrink-0" aria-hidden="true">
        <span className="absolute inset-0 animate-ping rounded-full bg-green/50" />
        <span className="relative size-full rounded-full bg-green" />
      </span>
      <span>
        Now: {person.now.role} at{" "}
        <span className="underline decoration-green/30 underline-offset-4 transition-colors group-hover:decoration-green">
          {person.now.org}
        </span>
      </span>
    </a>
  );
}

export function Hero() {
  return (
    <section id="top" className="px-[var(--gutter)] pt-[var(--gutter)]">
      <div className="panel hero relative overflow-hidden" data-hero>
        <RibbonBack />

        <h1 className="sr-only">
          {person.name}, {person.role}
        </h1>

        <p
          className="display hero-greet text-ink"
          data-reveal="words"
          data-inview=""
          aria-hidden="true"
        >
          <Words text={`Hi there, I’m ${person.firstName}`} />
        </p>

        <div aria-hidden="true">
          <p className="display hero-l1 hero-full text-green" data-hero-x="-1">
            <span className="block" data-reveal="words" data-inview="" style={{ "--d": "150ms" } as CSSProperties}>
              <Words text="Full" />
            </span>
          </p>
          <p className="display hero-l1 hero-stack text-green" data-hero-x="1">
            <span className="block" data-reveal="words" data-inview="" style={{ "--d": "250ms" } as CSSProperties}>
              <Words text="Stack" />
            </span>
          </p>
        </div>

        <div className="hero-portrait-wrap" data-hero-y="0.12">
          <div className="hero-portrait relative h-full w-full">
            <Image
              src={person.portrait}
              alt={person.name}
              fill
              preload
              quality={90}
              sizes="(max-width: 767px) 130vw, 60vw"
              className="object-contain object-top"
            />
          </div>
        </div>

        <p
          className="display hero-dev text-green"
          aria-hidden="true"
          data-hero-y="-0.08"
        >
          <span className="block" data-reveal="words" data-inview="" style={{ "--d": "380ms" } as CSSProperties}>
            <Words text="Developer" />
          </span>
        </p>

        <div className="hero-code" data-hero-y="-0.16">
          <CodeGlyph />
        </div>

        <RibbonFront />

        <ul className="hero-socials caps space-y-[0.55em] text-ink" data-reveal="up" data-inview="" style={{ "--d": "700ms" } as CSSProperties}>
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                className="nav-link"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hero-intro caps text-ink" data-reveal="up" data-inview="" style={{ "--d": "850ms" } as CSSProperties}>
          <p>{person.intro}</p>
          <NowLine className="mt-[1.4em]" />
        </div>
      </div>

      {/* Phones: the intro and links sit under the panel instead of beside the type. */}
      <div className="caps flex flex-col gap-6 px-[14px] pb-2 pt-7 text-[13px] md:hidden">
        <p className="max-w-[34ch]">{person.intro}</p>
        <NowLine />
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="inline-flex items-center gap-1 underline decoration-line underline-offset-4">
                {s.label} <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
