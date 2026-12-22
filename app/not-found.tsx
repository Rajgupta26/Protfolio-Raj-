import Link from "next/link";
import { person } from "@/lib/content";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col p-[var(--gutter)]">
      <div className="panel relative flex flex-1 flex-col justify-between overflow-hidden p-[clamp(20px,3vw,48px)]">
        <Link href="/" className="font-script text-[clamp(34px,3vw,44px)] leading-none text-ink">
          {person.firstName}
        </Link>
        <div>
          <p className="display text-[clamp(160px,42cqw,620px)] text-green">404</p>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="caps max-w-[38ch] text-[14px] text-ink">
              This page doesn’t exist — it might have moved, or the link has a typo.
            </p>
            <Link href="/" className="pill self-start">
              Back to the homepage
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
