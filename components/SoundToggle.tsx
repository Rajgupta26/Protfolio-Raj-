"use client";

import { useEffect, useRef, useState } from "react";

// Background music: "I Really Want to Stay at Your House" (Rosa Walton). Browsers only allow
// sound after a click, so this pill (bottom left, or a round button bottom right on phones, after the splash) is what starts it; it also
// pauses and resumes it, and the song pauses while the tab is hidden. If the file isn't in
// public/audio, the pill stays hidden.
export const SONG_SRC = "/audio/stay-at-your-house.mp3";

export function SoundToggle() {
  const audio = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    let alive = true;
    fetch(SONG_SRC, { method: "HEAD" })
      .then((r) => alive && setAvailable(r.ok))
      .catch(() => {});
    const sync = () => setPlaying(!a.paused);
    const fail = () => setAvailable(false);
    // Remember whether the song was on when the tab was hidden, to resume it on return.
    let wasPlaying = false;
    const onVisibility = () => {
      if (document.hidden) {
        wasPlaying = !a.paused;
        a.pause();
      } else if (wasPlaying) {
        a.play().catch(() => {});
      }
    };
    sync();
    a.addEventListener("play", sync);
    a.addEventListener("pause", sync);
    a.addEventListener("error", fail);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      alive = false;
      a.removeEventListener("play", sync);
      a.removeEventListener("pause", sync);
      a.removeEventListener("error", fail);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.volume = 0.55;
      a.play().catch(() => {});
    } else a.pause();
  };

  return (
    <>
      <audio ref={audio} id="bgm" src={SONG_SRC} loop preload="none" />
      {available ? (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          className="sound-toggle caps fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper px-4 py-2.5 max-md:left-auto max-md:right-4 max-md:size-11 max-md:justify-center max-md:p-0 md:bg-paper/85 text-[12px] leading-none text-ink shadow-[0_6px_24px_-12px_rgba(31,42,68,0.35)] md:backdrop-blur transition-colors duration-300 hover:border-ink md:bottom-6 md:left-6"
        >
          <span aria-hidden="true" className="sound-bars" data-playing={playing ? "" : undefined}>
            <i />
            <i />
            <i />
          </span>
          <span className="max-md:sr-only">{playing ? "Sound on" : "Sound off"}</span>
        </button>
      ) : null}
    </>
  );
}
