// The ↗ used on every link, drawn so it matches the mono text weight.
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`arrow-nudge inline-block h-[0.8em] w-[0.8em] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
    >
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}
