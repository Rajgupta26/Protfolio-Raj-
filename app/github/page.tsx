import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Arrow } from "@/components/Arrow";
import { Footer } from "@/components/Contact";
import { BestWeek, MonthBars, StreakStrip } from "@/components/github/Charts";
import { ContributionGraph } from "@/components/github/ContributionGraph";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { Words } from "@/components/Words";
import { person } from "@/lib/content";
import { getGitHub } from "@/lib/github";

export const metadata: Metadata = {
  title: `GitHub — ${person.name}`,
  description:
    `${person.name} on GitHub: the contribution graph, longest streak, busiest days, languages and most-starred repositories, live from GitHub.`,
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthYear = (iso: string) => `${MONTHS[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`;
const dayMonth = (iso: string) => `${+iso.slice(8, 10)} ${MONTHS[+iso.slice(5, 7) - 1]}`;
const n = (v: number) => v.toLocaleString("en-US");

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#0a6150",
  Python: "#0e1311",
  JavaScript: "#c7a330",
  "C#": "#a5b7c6",
  "Jupyter Notebook": "#717475",
  Dart: "#d2ccb7",
};

export default async function GitHubPage() {
  if (!person.github) notFound();
  const gh = await getGitHub();
  const profile = gh.user.html_url;

  const stats = [
    { value: n(gh.allTime), label: `Contributions since ${monthYear(gh.user.created_at)}` },
    { value: n(gh.lastYear), label: "In the last 12 months" },
    { value: n(gh.longestStreak.days), label: "Day longest streak" },
    { value: n(gh.repoCount), label: "Public repositories" },
    { value: n(gh.stars), label: "Stars earned" },
    { value: n(gh.user.followers), label: "Followers" },
  ];

  const langTotal = gh.languages.reduce((s, l) => s + l.count, 0) || 1;

  return (
    <>
      <Header />
      <main>
        {/* Hero: the headline numbers. */}
        <section id="top" className="px-[var(--gutter)] pt-[var(--gutter)]">
          <div className="panel relative overflow-hidden px-[clamp(18px,3.2vw,56px)] pb-[clamp(28px,3vw,52px)] pt-[calc(var(--header-h)+clamp(28px,5vw,80px))]">
            <p className="caps text-[12px] text-ink/70" data-reveal="up" data-inview="">
              GitHub · @{gh.user.login} · since {monthYear(gh.user.created_at)}
            </p>
            <h1 className="display mt-5 text-[clamp(72px,14cqw,260px)] text-green" data-reveal="words" data-inview="">
              <span className="sr-only">{person.name} on GitHub: </span>
              <Words text="Code in numbers" />
            </h1>
            <p className="mt-6 max-w-[54ch] text-[clamp(16px,1.35cqw,19px)] leading-relaxed text-ink/80" data-reveal="up" data-inview="" style={{ "--d": "300ms" } as CSSProperties}>
              What my work on GitHub adds up to, pulled live from my profile.
            </p>
            <dl className="mt-[clamp(40px,5cqw,80px)] grid grid-cols-2 border-t border-ink sm:grid-cols-3 xl:grid-cols-6">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse justify-end border-b border-ink/15 py-5 pr-4 xl:border-b-0 xl:border-r xl:pl-5 xl:first:pl-0 xl:last:border-r-0"
                  data-reveal="up"
                  data-inview=""
                  style={{ "--d": `${400 + i * 70}ms` } as CSSProperties}
                >
                  <dt className="caps mt-2 text-[11px] text-ink/70">{s.label}</dt>
                  <dd className="display text-[clamp(52px,6cqw,104px)] text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* The contribution graph. */}
        <section id="contributions" className="container-x py-[clamp(72px,9vw,150px)]">
          <div className="cq">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="display text-[clamp(64px,10cqw,190px)] text-green" data-reveal="words">
                <Words text="Contributions" />
              </h2>
              <p className="caps max-w-[34ch] text-[13px] md:mb-[1cqw] md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
                {n(gh.activeDays)} active days, mostly on {gh.busiestWeekday.day}s. Current streak: {gh.currentStreak} days.
              </p>
            </div>
            <div className="mt-[clamp(32px,4cqw,64px)]" data-reveal="up">
              <ContributionGraph calendars={gh.calendars} />
            </div>
          </div>
        </section>

        {/* Best moments: three records, each with a small chart of the real data. */}
        <section id="moments" className="container-x pb-[clamp(80px,10vw,170px)]">
          <div className="cq">
            <h2 className="display text-[clamp(64px,10cqw,190px)] text-green" data-reveal="words">
              <Words text="Best moments" />
            </h2>

            <div className="mt-[clamp(32px,4cqw,64px)] grid border-t border-ink md:grid-cols-3">
              <article className="border-b border-line py-8 md:border-b-0 md:border-r md:pr-8" data-reveal="up">
                <p className="caps text-[11px] text-mute">Longest streak</p>
                <p className="display mt-3 text-[clamp(64px,7cqw,128px)] text-ink">
                  {gh.longestStreak.days}
                  <span className="ml-2 align-baseline text-[0.32em] text-green">days</span>
                </p>
                <p className="mt-2 text-[15px] text-ink/75">
                  {dayMonth(gh.longestStreak.start)} → {dayMonth(gh.longestStreak.end)} {gh.longestStreak.end.slice(0, 4)}, a contribution every single day.
                </p>
                <div className="mt-6">
                  <StreakStrip counts={gh.longestStreak.counts} />
                </div>
              </article>

              <article className="border-b border-line py-8 md:border-b-0 md:border-r md:px-8" data-reveal="up" style={{ "--d": "90ms" } as CSSProperties}>
                <p className="caps text-[11px] text-mute">Biggest day</p>
                <p className="display mt-3 text-[clamp(64px,7cqw,128px)] text-ink">
                  {gh.bestDay.count}
                  <span className="ml-2 align-baseline text-[0.32em] text-green">contributions</span>
                </p>
                <p className="mt-2 text-[15px] text-ink/75">On {dayMonth(gh.bestDay.date)} {gh.bestDay.date.slice(0, 4)}, the most in a single day.</p>
                <div className="mt-6">
                  <BestWeek week={gh.bestDay.week} best={gh.bestDay.date} />
                </div>
              </article>

              <article className="py-8 md:pl-8" data-reveal="up" style={{ "--d": "180ms" } as CSSProperties}>
                <p className="caps text-[11px] text-mute">Busiest month</p>
                <p className="display mt-3 text-[clamp(64px,7cqw,128px)] text-ink">
                  {n(gh.busiestMonth.total)}
                  <span className="ml-2 align-baseline text-[0.32em] text-green">in {monthYear(`${gh.busiestMonth.key}-01`)}</span>
                </p>
                <p className="mt-2 text-[15px] text-ink/75">Every month since I got going, with the busiest picked out.</p>
                <div className="mt-6">
                  <MonthBars months={gh.months} busiest={gh.busiestMonth.key} />
                </div>
              </article>
            </div>

          </div>
        </section>

        {/* Languages across his own repositories. */}
        <section id="languages" className="container-x pb-[clamp(80px,10vw,170px)]">
          <div className="cq grid gap-8 md:grid-cols-[25.7fr_74.3fr] md:gap-10">
            <h2 className="display text-[clamp(56px,6.6cqw,120px)] text-green" data-reveal="words">
              <Words text="Languages" />
            </h2>
            <div className="md:pt-[1.2cqw]" data-reveal="up">
              <p className="caps text-[12px] text-mute">Main language of {langTotal} of my own repositories</p>
              <div className="mt-5 flex h-5 w-full overflow-hidden">
                {gh.languages.map((l) => (
                  <span
                    key={l.name}
                    title={`${l.name}: ${l.count}`}
                    style={{ width: `${(l.count / langTotal) * 100}%`, background: LANG_COLORS[l.name] ?? "#b9b4a3" }}
                  />
                ))}
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
                {gh.languages.map((l) => (
                  <li key={l.name} className="flex items-center gap-2.5 text-[15px]">
                    <span className="size-3 shrink-0" style={{ background: LANG_COLORS[l.name] ?? "#b9b4a3" }} />
                    <span className="text-ink">{l.name}</span>
                    <span className="text-mute">{Math.round((l.count / langTotal) * 100)}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Most-starred repositories. */}
        <section id="repos" className="container-x pb-[clamp(90px,10vw,170px)]">
          <div className="cq">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="display text-[clamp(64px,10cqw,190px)] text-green" data-reveal="words">
                <Words text="Most starred" />
              </h2>
              <p className="caps max-w-[30ch] text-[13px] md:mb-[1cqw] md:text-[clamp(12px,1.02cqw,15px)]" data-reveal="up">
                {n(gh.reposThisYear)} new repositories so far in {gh.asOf.slice(0, 4)}.
              </p>
            </div>
            <ul className="mt-[clamp(32px,4cqw,64px)] grid gap-x-10 gap-y-12 border-t border-ink pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {gh.topRepos.map((r, i) => (
                <li key={r.name} data-reveal="up" style={{ "--d": `${(i % 3) * 80}ms` } as CSSProperties}>
                  <a href={r.html_url} target="_blank" rel="noopener" className="group block">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="display break-all text-[clamp(30px,2.6cqw,44px)] text-ink transition-colors group-hover:text-green">{r.name}</h3>
                      <span className="caps shrink-0 text-[13px] text-green">★ {r.stargazers_count}</span>
                    </div>
                    <p className="mt-3 min-h-[3em] text-[14px] leading-relaxed text-ink/75">{r.description ?? "No description yet."}</p>
                    <p className="caps mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-mute">
                      {r.language ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="size-2" style={{ background: LANG_COLORS[r.language] ?? "#b9b4a3" }} />
                          {r.language}
                        </span>
                      ) : null}
                      {r.forks_count > 0 ? <span>{r.forks_count} fork{r.forks_count === 1 ? "" : "s"}</span> : null}
                      <span>Updated {monthYear(r.pushed_at)}</span>
                      <span className="inline-flex items-center gap-1 text-ink">
                        Repo <Arrow />
                      </span>
                    </p>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-[clamp(56px,6cqw,100px)] flex flex-col items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center" data-reveal="up">
              <p className="max-w-[46ch] text-[15px] text-ink/75">
                Everything else lives on GitHub: all {n(gh.repoCount)} repositories, from hackathon builds to client prototypes.
              </p>
              <a href={profile} target="_blank" rel="noopener" className="pill">
                Follow @{gh.user.login} <Arrow />
              </a>
            </div>
            <p className="mt-6 text-[12px] text-mute">
              Live from GitHub, refreshed every few hours. Last updated {dayMonth(gh.asOf)} {gh.asOf.slice(0, 4)}.{" "}
              Contribution counts are public activity only.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <Motion />
    </>
  );
}
