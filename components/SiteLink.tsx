"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

// Internal links navigate client-side, so the page never reloads and the background music
// (components/SoundToggle.tsx) keeps playing between pages. "#section" links on the homepage
// stay plain anchors: components/Motion.tsx scrolls to them with Lenis.
export function SiteLink({ href, ...props }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const onHome = usePathname() === "/";
  if (href.startsWith("#") || (onHome && href.startsWith("/#"))) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
