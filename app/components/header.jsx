'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <>

      {/* ================= 2. HERO SECTION ================= */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20 text-center"
      >
        <img
          src="/hero-bg.jpeg"
          alt="Pixora AI Showcase Background"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.2]"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:whitespace-nowrap lg:text-6xl">
            Turn Your Imagination Into Motion.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Create stunning AI-powered videos from images and existing footage.
            Bring your ideas to life with Pixora.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#studio"
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:opacity-90"
            >
              Start Creating
            </a>
            <Link
              href="/explore"
              className="rounded-xl border border-white/25 bg-black/40 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}