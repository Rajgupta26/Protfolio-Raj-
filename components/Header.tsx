"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, person } from "@/lib/content";
import { Arrow } from "./Arrow";
import { SiteLink } from "./SiteLink";

// Always-visible header. Transparent while it sits inside the hero panel, solid white once
// the page scrolls, so it never fights the sections underneath.
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const isActive = (href: string) => (href.startsWith("/#") ? onHome && active === href.slice(1) : pathname === href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    // The hero is observed too, so the highlight clears when you're back at the top.
    const sections = ["#top", ...nav.filter((n) => n.href.startsWith("/#")).map((n) => n.href.slice(1))]
      .map((href) => document.querySelector(href))
      .filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id === "top" ? null : `#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,translate] duration-500 ${
        scrolled || open
          ? "bg-paper shadow-[0_1px_0_var(--line)]"
          : "translate-y-[var(--gutter)] bg-transparent"
      }`}
    >
      <div className="flex h-[var(--header-h)] items-center justify-between gap-6 px-[calc(var(--gutter)+clamp(14px,2.6vw,44px))]">
        <SiteLink
          href={onHome ? "#top" : "/"}
          data-logo
          className="font-script text-[clamp(34px,3vw,44px)] leading-none text-ink transition-transform duration-300 hover:scale-[1.05]"
          aria-label={`${person.name}, back to top`}
          onClick={() => setOpen(false)}
        >
          {person.firstName}
        </SiteLink>

        <nav
          aria-label="Primary"
          className={`hidden items-center gap-[clamp(28px,3.4vw,56px)] rounded-full px-[clamp(28px,3vw,48px)] py-4 transition-colors duration-500 md:flex ${
            scrolled ? "bg-sand" : "bg-paper"
          }`}
        >
          {nav.map((n) => (
            <SiteLink
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "true" : undefined}
              className="nav-link caps text-[15px] leading-none text-ink"
            >
              {n.label}
            </SiteLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={person.resume}
            target="_blank"
            rel="noopener"
            className="pill hidden md:inline-flex"
          >
            Resume <Arrow />
          </a>
          <button
            type="button"
            className="caps inline-flex h-11 items-center rounded-full border border-ink px-5 text-[13px] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="h-[calc(100svh-var(--header-h))] overflow-y-auto bg-paper px-[calc(var(--gutter)+14px)] pb-10 pt-4 md:hidden"
        >
          <ul className="border-t border-line">
            {nav.map((n) => (
              <li key={n.href} className="border-b border-line">
                <SiteLink
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="display block py-4 text-[17vw] text-green"
                >
                  {n.label}
                </SiteLink>
              </li>
            ))}
          </ul>
          <a
            href={person.resume}
            target="_blank"
            rel="noopener"
            className="pill mt-8"
          >
            Resume <Arrow />
          </a>
        </div>
      ) : null}
    </header>
  );
}
