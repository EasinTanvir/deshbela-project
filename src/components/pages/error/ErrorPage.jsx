"use client";

import Link from "next/link";

export default function ErrorPage({ retry }) {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Something went wrong</p>
      <h1 className="mt-2 font-serif text-4xl font-bold leading-tight text-ink md:text-5xl">
        This page could not be loaded
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted">
        It may be a short problem with our connection. Please try again in a moment.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="h-11 bg-brand px-5 text-sm font-semibold text-paper hover:bg-brand-dark"
        >
          Try again
        </button>
        <Link href="/" className="flex h-11 items-center border border-ink px-5 text-sm font-semibold text-ink">
          Go to the front page
        </Link>
      </div>
    </section>
  );
}
