import { contact, credits, nav, person, socials } from "@/lib/content";
import { Arrow } from "./Arrow";
import { ContactForm } from "./ContactForm";
import { MumbaiTime } from "./MumbaiTime";
import { Words } from "./Words";
import { SiteLink } from "./SiteLink";

export function Contact() {
  return (
    <section id="contact" className="container-x scroll-mt-[var(--header-h)] pb-[clamp(90px,10vw,160px)]">
      <div className="cq">
        <h2 className="sr-only">Have an idea? Tell me about it</h2>

        {/* Staircase from the reference: line one left with a note beside it, line two
            pushed right with the round button tucked in front of it. */}
        <div className="grid items-center gap-x-[3cqw] gap-y-5 md:grid-cols-[12cqw_auto_1fr]">
          <span className="hidden md:block" />
          <p className="display text-[clamp(64px,10cqw,190px)] text-navy" data-reveal="words" aria-hidden="true">
            <Words text="Have an idea?" />
          </p>
          <p className="caps hidden max-w-[34ch] md:block md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
            {contact.lead}
          </p>
        </div>

        <div className="mt-3 flex flex-col-reverse items-start gap-6 md:mt-[1.2cqw] md:flex-row md:items-center md:gap-[2.2cqw] md:pl-[27cqw]">
          <a
            href="#contact-form"
            data-reveal="up"
            className="caps group grid aspect-[1.85] w-[clamp(150px,15cqw,250px)] shrink-0 place-items-center rounded-[50%] border border-ink text-center text-[clamp(11px,.95cqw,14px)] leading-[1.35] transition-[background-color,color,translate] duration-500 hover:-translate-y-[3px] hover:bg-ink hover:text-paper"
          >
            <span>
              Write me
              <br />
              a letter <Arrow />
            </span>
          </a>
          <p className="caps max-w-[34ch] text-[13px] md:hidden" data-reveal="up">
            {contact.lead}
          </p>
          <p className="display text-[clamp(64px,10cqw,190px)] text-navy" data-reveal="words" aria-hidden="true">
            <Words text="Tell me about it" start={3} />
          </p>
        </div>

        <div id="contact-form" className="mt-[clamp(56px,6cqw,100px)] scroll-mt-[calc(var(--header-h)+16px)]" data-reveal="up">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-paper">
      <div className="container-x">
        <div className="cq pb-28 pt-[clamp(64px,8vw,130px)]">
          <p className="display whitespace-nowrap text-[18.8cqw]" data-reveal="words">
            <Words text="Let's make it official" />
          </p>

          <div className="mt-[clamp(28px,3.4cqw,56px)] flex flex-col items-start gap-x-16 gap-y-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[44ch] text-[clamp(16px,1.4cqw,20px)] leading-relaxed text-paper/85" data-reveal="up">
              {person.name}, full-stack developer in Mumbai and {person.now.role.toLowerCase()} at {person.now.org}.
            </p>
            <SiteLink href="/#contact-form" className="pill shrink-0 border-paper bg-paper text-ink">
              Write me a letter <Arrow />
            </SiteLink>
          </div>

          <div className="mt-[clamp(56px,6cqw,100px)] flex flex-col gap-x-16 gap-y-10 md:flex-row md:justify-between">
            <ul className="caps footer-links flex flex-wrap gap-x-8 gap-y-3 text-[13px]">
              {nav.map((n) => (
                <li key={n.href}>
                  <SiteLink href={n.href} className="nav-link">
                    {n.label}
                  </SiteLink>
                </li>
              ))}
              <li>
                <a href={person.resume} target="_blank" rel="noopener" className="nav-link">
                  Resume
                </a>
              </li>
            </ul>
            <ul className="caps footer-links flex flex-wrap gap-x-8 gap-y-3 text-[13px] md:justify-end">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="nav-link">
                    {s.label}
                  </a>
                </li>
              ))}
              <li className="flex flex-wrap items-baseline gap-x-3">
                <a href={person.phone.href} className="nav-link">
                  {person.phone.label}
                </a>
                <MumbaiTime />
              </li>
            </ul>
          </div>

          {/* The bottom padding keeps this row clear of the floating sound button. */}
          <div className="mt-10 flex flex-col gap-3 border-t border-paper/20 pt-6 text-[12px] text-paper/70 md:flex-row md:justify-between">
            <p>© 2026 {person.name}</p>
            <p className="flex flex-wrap gap-x-5 gap-y-1">
              {credits.map((c) => (
                <a key={c.href} href={c.href} target="_blank" rel="noopener" className="hover:text-paper">
                  {c.label}
                </a>
              ))}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
