import Link from "next/link";

type SectionPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  tone?: "neutral" | "violet" | "blue";
};

const toneStyles = {
  neutral: "bg-white/[0.045]",
  violet: "bg-violet-300/[0.055]",
  blue: "bg-sky-300/[0.05]",
};

export default function SectionPage({
  eyebrow,
  title,
  description,
  tone = "neutral",
}: SectionPageProps) {
  return (
    <main
      aria-labelledby="section-page-title"
      className="relative isolate flex min-h-[calc(100svh-76px)] items-center overflow-hidden border-b border-white/[0.07] bg-[#08090c] px-5 py-20 text-white sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-56 left-1/2 h-[620px] w-[min(90vw,1000px)] -translate-x-1/2 rounded-full blur-3xl ${toneStyles[tone]}`}
      />
      <div className="relative mx-auto w-full max-w-[1120px]">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-200" />
            {eyebrow}
          </p>
          <h1
            id="section-page-title"
            className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-400 sm:text-lg sm:leading-8">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/#made-with"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white bg-white px-5 text-sm font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              Explore Pixora
            </Link>
            <Link
              href="/pricing"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.035] px-5 text-sm font-semibold text-neutral-200 transition duration-200 hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              View plans
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
