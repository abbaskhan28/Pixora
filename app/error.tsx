"use client";

import Link from "next/link";

export default function ErrorPage({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="flex min-h-[calc(100svh-76px)] items-center justify-center bg-[#08090c] px-5 py-20 text-white">
      <section
        aria-labelledby="error-title"
        className="w-full max-w-lg rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 shadow-[0_32px_90px_-56px_rgba(255,255,255,0.2)] sm:p-10"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Pixora
        </p>
        <h1
          id="error-title"
          className="mt-4 text-3xl font-semibold tracking-[-0.04em]"
        >
          Something went wrong
        </h1>
        <p className="mt-3 text-sm leading-6 text-neutral-400">
          The page could not load right now. Try again, or head back to Pixora.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="min-h-11 rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-semibold text-neutral-200 transition hover:border-white/30 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Back home
          </Link>
        </div>
      </section>
    </main>
  );
}
