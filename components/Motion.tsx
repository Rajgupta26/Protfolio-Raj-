"use client";

import { useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __page?: () => void;
    __hydrated?: boolean;
  }
}

// Rendered last on the page, so its effect runs after everything above has hydrated.
// - [data-speed] elements drift vertically against the scroll (transform).
// - Hero layers spread apart as the hero scrolls away; the Workstation word slides (translate,
//   which leaves each element's own CSS transform alone).
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reveals and clips are started by the page script in app/layout.tsx; this picks up anything
    // rendered since, after a client-side navigation.
    window.__page?.();
    window.__hydrated = true;

    if (reduce) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      // The letter's message box scrolls itself only when a long message overflows it; otherwise
      // the wheel moves the page as it does everywhere else.
      prevent: (node) => node instanceof HTMLTextAreaElement && node.scrollHeight > node.clientHeight + 8,
    });
    // Hold scrolling while the signature splash is up.
    const onSplashDone = () => lenis.start();
    if (root.classList.contains("is-splash")) {
      lenis.stop();
      window.addEventListener("splash:done", onSplashDone, { once: true });
    }

    const headerOffset = () =>
      parseFloat(getComputedStyle(root).getPropertyValue("--header-h")) || 88;

    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const raw = a.getAttribute("href") ?? "";
      // "/#section" links scroll smoothly on the homepage and navigate normally elsewhere.
      if (raw.startsWith("/#") && location.pathname !== "/") return;
      const hash = raw.startsWith("/") ? raw.slice(1) : raw;
      const target = hash === "#top" ? document.body : document.querySelector(hash);
      if (!target) return;
      ev.preventDefault();
      // Two frames: lets the mobile menu close and release its scroll lock first.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const y =
            hash === "#top"
              ? 0
              : target.getBoundingClientRect().top + window.scrollY - headerOffset() + 1;
          lenis.scrollTo(y, { duration: 1.4 });
          history.replaceState(null, "", hash);
        }),
      );
    };
    document.addEventListener("click", onClick);

    // Phones scroll on their own thread, so anything moved by script on scroll trails behind the
    // finger and shakes. They keep the reveals and clips, but not the scroll-linked drift.
    const drift = !window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;

    const speedEls = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const heroX = Array.from(document.querySelectorAll<HTMLElement>("[data-hero-x]"));
    const heroY = Array.from(document.querySelectorAll<HTMLElement>("[data-hero-y]"));
    const wsX = Array.from(document.querySelectorAll<HTMLElement>("[data-ws-x]"));
    let vh = window.innerHeight;

    const update = () => {
      for (const el of speedEls) {
        // Measure the parent so the element's own offset never feeds back into itself.
        const r = (el.parentElement ?? el).getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) continue;
        const fromCenter = r.top + r.height / 2 - vh / 2;
        const s = parseFloat(el.dataset.speed ?? "0");
        el.style.transform = `translate3d(0, ${(-fromCenter * s).toFixed(1)}px, 0)`;
      }
      if (hero) {
        const h = hero.offsetHeight;
        const p = Math.min(Math.max(window.scrollY / h, 0), 1.2);
        for (const el of heroX) {
          el.style.translate = `${(parseFloat(el.dataset.heroX ?? "0") * p * 10).toFixed(2)}vw 0`;
        }
        for (const el of heroY) {
          el.style.translate = `0 ${(parseFloat(el.dataset.heroY ?? "0") * p * h).toFixed(1)}px`;
        }
      }
      for (const el of wsX) {
        const r = (el.parentElement ?? el).getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const prog = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.translate = `${(prog * 5 * parseFloat(el.dataset.wsX ?? "0")).toFixed(2)}vw 0`;
      }
    };

    const onResize = () => {
      vh = window.innerHeight;
      update();
    };
    if (drift) {
      lenis.on("scroll", update);
      window.addEventListener("resize", onResize);
      update();
    }

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("splash:done", onSplashDone);
      lenis.destroy();
    };
  }, []);

  return null;
}
