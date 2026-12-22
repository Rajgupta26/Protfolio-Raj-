import { cacheLife } from "next/cache";
import { person } from "./content";

// Live GitHub data for /github, cached for hours and refreshed in the background.
// Sources: the GitHub REST API (profile + repos) and github-contributions-api.jogruber.de
// (the public contributions calendar, which GitHub's own API only exposes with a token).
// Optional: set GITHUB_TOKEN to lift GitHub's 60-requests-an-hour anonymous limit.

const USER = person.github;

type RawUser = {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
};

type RawRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  pushed_at: string;
  fork: boolean;
};

type RawDay = { date: string; count: number; level: number };

export type Day = { date: string; count: number; level: number };
export type Repo = Omit<RawRepo, "fork">;

export type GitHubSummary = {
  asOf: string;
  user: RawUser;
  allTime: number;
  lastYear: number;
  activeDays: number;
  byYear: { year: number; total: number }[];
  longestStreak: { days: number; start: string; end: string; counts: number[] };
  currentStreak: number;
  bestDay: { date: string; count: number; week: Day[] };
  months: { key: string; total: number }[];
  busiestMonth: { key: string; total: number };
  busiestWeekday: { day: string; total: number };
  // Compact for the browser: `levels` has one character per cell, week by week from the
  // Sunday `start` ("0"-"4", or "." for days outside the range); `counts` lists the
  // contribution count of every non-"." cell in the same order.
  calendars: { id: string; label: string; total: number; start: string; levels: string; counts: number[] }[];
  repoCount: number;
  stars: number;
  forks: number;
  reposThisYear: number;
  languages: { name: string; count: number }[];
  topRepos: Repo[];
  repos: Record<string, Repo>;
};

async function getJSON<T>(url: string, github: boolean): Promise<T> {
  const headers: Record<string, string> = { "User-Agent": "portfolio-site" };
  if (github) {
    headers.Accept = "application/vnd.github+json";
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return res.json() as Promise<T>;
}

const DAY = 86_400_000;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const utc = (date: string) => Date.parse(`${date}T00:00:00Z`);

function calendar(days: Map<string, Day>, from: string, to: string) {
  // Columns are weeks starting on Sunday, like GitHub's own graph.
  const start = utc(from) - new Date(utc(from)).getUTCDay() * DAY;
  const end = utc(to);
  let levels = "";
  const counts: number[] = [];
  for (let t = start; t <= end; t += 7 * DAY) {
    for (let i = 0; i < 7; i++) {
      const d = iso(t + i * DAY);
      if (d < from || d > to) {
        levels += ".";
        continue;
      }
      const day = days.get(d);
      levels += String(Math.min(4, Math.max(0, day?.level ?? 0)));
      counts.push(day?.count ?? 0);
    }
  }
  return { start: iso(start), levels, counts };
}

const strip = (r: RawRepo): Repo => {
  const { fork, ...rest } = r;
  void fork;
  return rest;
};

function summarize(user: RawUser, rawRepos: RawRepo[], rawDays: RawDay[], asOf: string): GitHubSummary {
  const days = rawDays
    .filter((d) => d.date >= user.created_at.slice(0, 10) && d.date <= asOf)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({ date: d.date, count: d.count, level: d.level }));
  const byDate = new Map(days.map((d) => [d.date, d]));

  const allTime = days.reduce((n, d) => n + d.count, 0);
  const yearAgo = iso(utc(asOf) - 364 * DAY);
  const lastYear = days.filter((d) => d.date >= yearAgo).reduce((n, d) => n + d.count, 0);
  const activeDays = days.filter((d) => d.count > 0).length;

  const yearTotals = new Map<number, number>();
  for (const d of days) yearTotals.set(+d.date.slice(0, 4), (yearTotals.get(+d.date.slice(0, 4)) ?? 0) + d.count);
  const byYear = [...yearTotals].map(([year, total]) => ({ year, total })).sort((a, b) => b.year - a.year);

  let longest = { days: 0, start: "", end: "" };
  let run = 0;
  let runStart = "";
  for (const d of days) {
    if (d.count > 0) {
      if (run === 0) runStart = d.date;
      run += 1;
      if (run > longest.days) longest = { days: run, start: runStart, end: d.date };
    } else run = 0;
  }
  const streakCounts = days.filter((d) => d.date >= longest.start && d.date <= longest.end).map((d) => d.count);

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) currentStreak += 1;
    else if (days[i].date === asOf) continue; // today isn't over yet
    else break;
  }

  const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0] ?? { date: asOf, count: 0, level: 0 });
  const bestWeek = [-3, -2, -1, 0, 1, 2, 3].map((o) => {
    const d = iso(utc(best.date) + o * DAY);
    return byDate.get(d) ?? { date: d, count: 0, level: 0 };
  });

  const monthTotals = new Map<string, number>();
  for (const d of days) monthTotals.set(d.date.slice(0, 7), (monthTotals.get(d.date.slice(0, 7)) ?? 0) + d.count);
  const months = [...monthTotals].map(([key, total]) => ({ key, total })).sort((a, b) => a.key.localeCompare(b.key));
  const firstActive = months.findIndex((m) => m.total > 0);
  const activeMonths = firstActive >= 0 ? months.slice(firstActive) : months;
  const busiestMonth = activeMonths.reduce((a, b) => (b.total > a.total ? b : a), activeMonths[0] ?? { key: asOf.slice(0, 7), total: 0 });

  const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const weekdayTotals = new Array(7).fill(0);
  for (const d of days) weekdayTotals[new Date(utc(d.date)).getUTCDay()] += d.count;
  const wd = weekdayTotals.indexOf(Math.max(...weekdayTotals));

  const year = +asOf.slice(0, 4);
  const calendars = [
    { id: "last", label: "Last 12 months", total: lastYear, ...calendar(byDate, yearAgo, asOf) },
    ...byYear
      .filter((y) => y.total > 10)
      .map((y) => ({
        id: String(y.year),
        label: String(y.year),
        total: y.total,
        ...calendar(byDate, `${y.year}-01-01`, y.year === year ? asOf : `${y.year}-12-31`),
      })),
  ];

  const own = rawRepos.filter((r) => !r.fork && r.name !== user.login);
  const langCounts = new Map<string, number>();
  for (const r of own) if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
  const languages = [...langCounts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  const topRepos = [...own]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, 6)
    .map(strip);

  return {
    asOf,
    user,
    allTime,
    lastYear,
    activeDays,
    byYear,
    longestStreak: { ...longest, counts: streakCounts },
    currentStreak,
    bestDay: { date: best.date, count: best.count, week: bestWeek },
    months: activeMonths,
    busiestMonth,
    busiestWeekday: { day: weekdayNames[wd], total: weekdayTotals[wd] },
    calendars,
    repoCount: user.public_repos,
    stars: own.reduce((n, r) => n + r.stargazers_count, 0),
    forks: own.reduce((n, r) => n + r.forks_count, 0),
    reposThisYear: own.filter((r) => r.created_at.startsWith(String(year))).length,
    languages,
    topRepos,
    repos: Object.fromEntries(rawRepos.map((r) => [r.name, strip(r)])),
  };
}

export async function getGitHub(): Promise<GitHubSummary> {
  "use cache";
  cacheLife("hours");
  const [user, repos, contributions] = await Promise.all([
    getJSON<RawUser>(`https://api.github.com/users/${USER}`, true),
    getJSON<RawRepo[]>(`https://api.github.com/users/${USER}/repos?per_page=100&type=owner&sort=pushed`, true),
    getJSON<{ contributions: RawDay[] }>(`https://github-contributions-api.jogruber.de/v4/${USER}?y=all`, false),
  ]);
  return summarize(user, repos, contributions.contributions, new Date().toISOString().slice(0, 10));
}
