"use client";

import { useSyncExternalStore } from "react";

const clock = () =>
  new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date());
const everySecond = (tick: () => void) => {
  const t = setInterval(tick, 1000);
  return () => clearInterval(t);
};

// Raj's local time, so people know when calling makes sense. Empty until the page has loaded.
export function MumbaiTime() {
  const time = useSyncExternalStore(everySecond, clock, () => "");
  return <span className="text-paper/70">{time ? `${time} in Mumbai` : "\u00a0"}</span>;
}
