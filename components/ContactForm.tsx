"use client";

import Image from "next/image";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendMessage, type ContactField, type ContactState } from "@/app/actions/contact";
import { contact, person } from "@/lib/content";
import { Arrow } from "./Arrow";

const initial: ContactState = { status: "idle", message: "" };
const EASE = "cubic-bezier(.7,0,.2,1)";
const SETTLE = "cubic-bezier(.2,.7,.1,1)";

// Keeps a blank at least as wide as its text. CSS field-sizing alone misses text filled in by the
// browser's autofill, and some browsers don't support it.
const fit = (text: string) => ({ minWidth: `min(100%, max(7.5em, ${text.length + 2}ch))` });

// The contact form is a letter to Raj. The envelope beside it addresses itself while someone
// types, its stamp follows the topic, and once the message has really been sent the letter goes
// into the envelope, gets postmarked and leaves.
function Letter({ onAnother }: { onAnother: () => void }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  // Controlled, so a failed send never wipes what someone typed.
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [topic, setTopic] = useState("");
  const [delivered, setDelivered] = useState(false);
  const [postmark, setPostmark] = useState("");
  const desk = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);

  // Fields changed since the last send: their error goes away as soon as someone edits them.
  const [edited, setEdited] = useState<Partial<Record<ContactField, boolean>>>({});
  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setEdited((d) => ({ ...d, [k]: true }));
  };
  const err = (k: ContactField) => (edited[k] ? undefined : state.errors?.[k]);
  const allFixed = !!state.errors && Object.keys(state.errors).every((k) => edited[k as ContactField]);
  const stamp = contact.topics.find((t) => t.value === topic) ?? contact.topics.find((t) => t.stamp === "Hello")!;

  // Submitted by hand rather than through the form's action alone, because React clears a form
  // after its action runs, which would drop the chosen topic when a send fails.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setEdited({});
    startTransition(() => action(data));
  };

  useEffect(() => {
    if (state.errors) sheet.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  useEffect(() => {
    if (state.status !== "sent") return;
    let alive = true;
    const running: Animation[] = [];
    post(desk.current, sheet.current, running, (date) => alive && setPostmark(date)).finally(() => {
      if (!alive) return;
      const wide = window.matchMedia("(min-width: 900px)").matches;
      // Keep the desk's height on wide screens so nothing below it jumps.
      if (wide && desk.current) desk.current.style.minHeight = `${desk.current.offsetHeight}px`;
      setDelivered(true);
    });
    return () => {
      alive = false;
      running.forEach((a) => a.cancel());
    };
  }, [state]);

  // On phones the desk gets much shorter once the letter is gone, so bring the reply into view.
  useEffect(() => {
    if (delivered && !window.matchMedia("(min-width: 900px)").matches) thanks.current?.scrollIntoView({ block: "center" });
  }, [delivered]);

  return (
    <div ref={desk} className="desk panel">
      <div className="desk-aside">
        <p className="max-w-[30ch] text-[15px] leading-relaxed text-ink/80">
          Projects, freelance work, internships or just a hello. I read every message.
        </p>
        <p className="mt-5 text-[15px] leading-[1.9] text-ink/80">
          Not one for letters?
          <br />
          Email{" "}
          <a href={`mailto:${person.email}`} className="desk-link">
            {person.email}
          </a>
          <br />
          Call{" "}
          <a href={person.phone.href} className="desk-link whitespace-nowrap">
            {person.phone.label}
          </a>
        </p>
      </div>

      <div role="status" className="desk-status">
        {delivered ? (
          <div ref={thanks} className="desk-thanks">
            <p className="display text-[clamp(72px,11cqw,190px)] text-navy">Letter sent</p>
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-ink/80">{state.message}</p>
            <button type="button" onClick={onAnother} className="pill">
              Write another <Arrow />
            </button>
          </div>
        ) : null}
      </div>

      {delivered ? null : (
        <>
          <div className="env env-back" data-env aria-hidden="true">
            <span className="env-flap" data-flap />
          </div>

          <form
            ref={sheet}
            action={action}
            onSubmit={submit}
            noValidate
            inert={state.status === "sent"}
            className="sheet"
          >
            <div data-ink>
              {/* Honeypot for bots; hidden from people and assistive tech. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
                </label>
              </div>

              <p className="font-script text-[clamp(44px,5cqw,76px)] leading-none text-navy">Dear {person.firstName},</p>

              <div className="sheet-line mt-7">
                <label>
                  My name is{" "}
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    value={values.name}
                    style={fit(values.name)}
                    onChange={set("name")}
                    aria-invalid={!!err("name")}
                    aria-describedby={err("name") ? "err-name" : undefined}
                    placeholder="your name"
                    className="blank"
                  />
                </label>
                {err("name") ? <span id="err-name" className="sheet-err">{err("name")}</span> : null}
              </div>

              <fieldset className="sheet-line mt-4">
                <legend className="mb-2">and I&rsquo;d like to talk about</legend>
                <span className="inline-flex flex-wrap gap-2 align-middle">
                  {contact.topics.map((t) => (
                    <label key={t.value} className="topic">
                      <input
                        type="radio"
                        name="subject"
                        value={t.value}
                        checked={topic === t.value}
                        onChange={() => setTopic(t.value)}
                      />
                      <span>{t.value}</span>
                    </label>
                  ))}
                </span>
              </fieldset>

              <div className="sheet-line mt-6">
                <label className="block">
                  Here&rsquo;s what I have in mind:
                  <textarea
                    name="message"
                    required
                    rows={4}
                    data-lenis-prevent
                    value={values.message}
                    onChange={set("message")}
                    aria-invalid={!!err("message")}
                    aria-describedby={err("message") ? "err-message" : undefined}
                    placeholder="the idea, the timeline, anything I should know"
                    className="ruled"
                  />
                </label>
                {err("message") ? <span id="err-message" className="sheet-err">{err("message")}</span> : null}
              </div>

              <div className="sheet-line mt-6">
                <label>
                  Write back to me at{" "}
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    style={fit(values.email)}
                    onChange={set("email")}
                    aria-invalid={!!err("email")}
                    aria-describedby={err("email") ? "err-email" : undefined}
                    placeholder="you@company.com"
                    className="blank"
                  />
                </label>
                {err("email") ? <span id="err-email" className="sheet-err">{err("email")}</span> : null}
              </div>

              <div className="mt-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-7">
                <p aria-hidden="true" className="min-w-0 max-w-full text-[15px] text-ink/70">
                  Yours,
                  <span
                    className={`mt-1 block truncate pb-2 pr-3 font-script text-[clamp(40px,4.4cqw,64px)] leading-[1.15] transition-colors duration-500 ${
                      values.name ? "text-ink" : "text-ink/20"
                    }`}
                  >
                    {values.name || "your name"}
                  </span>
                </p>
                <button type="submit" disabled={pending} className="pill bg-ink text-paper hover:bg-navy-deep disabled:opacity-60">
                  {pending ? "Sending…" : "Send the letter"} <Arrow />
                </button>
              </div>

              <p aria-live="polite" className="text-[15px] text-[#a8401f] [&:not(:empty)]:mt-5">
                {state.status === "error" && !allFixed ? state.message : ""}
              </p>
            </div>
          </form>

          <div className="env env-front" data-env aria-hidden="true">
            <div className="env-from">
              <span>From</span>
              <span className="truncate">{values.name || "you"}</span>
              <span className="truncate opacity-75">{values.email}</span>
            </div>
            <div className="env-to">
              <span className="block text-[.62em] opacity-75">To</span>
              <span className="font-script block text-[2.9em] leading-[1.1]">{person.name}</span>
              <span className="block">{person.city}</span>
            </div>
            <div className="stamp" key={stamp.stamp}>
              <div className="stamp-face" style={{ background: stamp.tint }}>
                <Image src={person.portrait} alt="" width={160} height={174} className="stamp-photo" />
                <span className="display stamp-word">{stamp.stamp}</span>
              </div>
            </div>
            <svg className="postmark" data-postmark viewBox="0 0 200 90" fill="none" stroke="currentColor" strokeWidth="2.4">
              <circle cx="45" cy="45" r="41" />
              <circle cx="45" cy="45" r="27" strokeWidth="1.6" />
              <defs>
                <path id="postmark-arc" d="M14.500 45a30.500 30.500 0 0 1 61 0" />
              </defs>
              <text className="postmark-text" fontSize="10.500">
                <textPath href="#postmark-arc" startOffset="50%" textAnchor="middle">MUMBAI</textPath>
              </text>
              <text className="postmark-text" x="45" y="49" textAnchor="middle" fontSize="11">{postmark}</text>
              {[22, 37, 52, 67].map((y) => (
                <path key={y} d={`M92 ${y}q9-8 18 0t18 0 18 0 18 0 18 0 18 0`} />
              ))}
            </svg>
          </div>
        </>
      )}
    </div>
  );
}

// Folds the sheet down, slides it into the envelope, stamps it and sends it off. Positions come
// from offset* values, which ignore the resting tilt, so the pieces line up on any layout.
async function post(
  desk: HTMLElement | null,
  sheet: HTMLElement | null,
  running: Animation[],
  setDate: (d: string) => void,
) {
  if (!desk || !sheet || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const envs = Array.from(desk.querySelectorAll<HTMLElement>("[data-env]"));
  const env = envs[1];
  const flap = desk.querySelector<HTMLElement>("[data-flap]");
  const mark = desk.querySelector<SVGElement>("[data-postmark]");
  const ink = sheet.querySelector<HTMLElement>("[data-ink]");
  if (!env || !flap || !mark || !ink) return;

  const play = (el: Element, frames: Keyframe[], duration: number, easing: string, delay = 0) => {
    const a = el.animate(frames, { duration, easing, delay, fill: "forwards" });
    running.push(a);
    return a.finished;
  };
  const kx = (env.offsetWidth * 0.86) / sheet.offsetWidth;
  const ky = (env.offsetHeight * 0.78) / sheet.offsetHeight;
  const x = env.offsetLeft - sheet.offsetLeft + env.offsetWidth * 0.07;
  const above = env.offsetTop - sheet.offsetTop - env.offsetHeight * 0.86;
  const inside = env.offsetTop - sheet.offsetTop + env.offsetHeight * 0.1;
  const at = (y: number) => `translate(${x}px, ${y}px) scale(${kx}, ${ky})`;
  const now = new Date();
  setDate(now.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase());

  await play(ink, [{ opacity: 1 }, { opacity: 0 }], 260, "ease");
  await Promise.all([
    ...envs.map((e) => play(e, [{ transform: "rotate(3deg)" }, { transform: "none" }], 500, SETTLE)),
    play(flap, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], 380, SETTLE, 200),
    play(sheet, [{ transform: "rotate(-0.7deg)" }, { transform: at(above) }], 760, EASE),
  ]);
  await play(sheet, [{ transform: at(above) }, { transform: at(inside) }], 520, "cubic-bezier(.5,0,.3,1)");
  await play(flap, [{ transform: "scaleY(1)" }, { transform: "scaleY(0)" }], 260, "ease-in");
  sheet.style.visibility = "hidden";
  await play(mark, [{ opacity: 0, transform: "rotate(-14deg) scale(2)" }, { opacity: 1, transform: "rotate(-8deg) scale(1)" }], 220, "cubic-bezier(.6,0,1,.6)");
  await Promise.all(envs.map((e) => play(e, [{ transform: "none" }, { transform: "translateY(5px) scale(.985)" }, { transform: "none" }], 260, "ease-out")));
  await Promise.all(
    envs.map((e) =>
      play(e, [{ transform: "none" }, { transform: "translateX(-26px) rotate(-3deg)", offset: 0.3 }, { transform: "translate(110cqw, -22cqw) rotate(12deg)" }], 1000, "cubic-bezier(.6,0,.7,.4)", 380),
    ),
  );
}

export function ContactForm() {
  // Remounting resets the action state after a successful send.
  const [round, setRound] = useState(0);
  return <Letter key={round} onAnother={() => setRound((r) => r + 1)} />;
}
