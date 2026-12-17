export default function Loader() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-6 shrink-0 animate-spin motion-reduce:animate-none"
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        strokeWidth="3"
        className="stroke-neutral-200 dark:stroke-neutral-800"
      ></circle>
      <circle
        cx="12"
        cy="12"
        r="9.5"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="25 75"
        className="stroke-zinc-950 dark:stroke-zinc-50"
      ></circle>
    </svg>
  );
}
