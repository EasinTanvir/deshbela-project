import Link from "next/link";

export default function LiveLink({ isLive = false }) {
  return (
    <Link
      href="/live"
      title={isLive ? "A live stream is on now" : "Live streams"}
      className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-live-badge hover:underline"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className={`h-4 w-4 ${isLive ? "animate-live-blink motion-reduce:animate-none" : ""}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
      </svg>
      {isLive ? "Live now" : "Live"}
    </Link>
  );
}
