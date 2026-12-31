export default function Loading() {
  return (
    <main className="flex min-h-[calc(100svh-76px)] items-center justify-center bg-[#08090c] px-5 py-20 text-white">
      <div
        role="status"
        aria-live="polite"
        className="flex w-full max-w-md flex-col items-center rounded-3xl border border-white/[0.07] bg-white/[0.02] px-7 py-12 text-center"
      >
        <div
          aria-hidden="true"
          className="relative flex h-12 w-12 items-center justify-center"
        >
          <span className="absolute inset-0 animate-spin rounded-2xl border border-white/15 border-t-white motion-reduce:animate-none" />
          <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.8)]" />
        </div>
        <h1 className="mt-6 text-lg font-semibold tracking-[-0.02em]">
          Loading Pixora
        </h1>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Please wait while we load your content.
        </p>
      </div>
    </main>
  );
}
