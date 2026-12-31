import Image from "next/image";

const steps = [
  {
    number: "1.",
    title: "Upload an image",
    description: "Any photo, artwork or render.",
    image: "/step-lake.svg",
    alt: "A still alpine lake framed by forested mountains",
  },
  {
    number: "2.",
    title: "Describe the motion",
    description: "Write a prompt or pick a preset.",
    image: "/step-motion.svg",
    alt: "A luminous blue digital portrait surrounded by motion trails",
  },
  {
    number: "3.",
    title: "Generate & share",
    description: "Export cinematic video in up to 4K.",
    image: "/step-drone.svg",
    alt: "A camera drone flying over a city at sunset",
  },
];

export default function ThreeSteps() {
  return (
    <section
      id="steps"
      aria-labelledby="steps-heading"
      className="relative isolate overflow-hidden border-b border-white/[0.07] bg-[#08090c] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-56 h-[520px] w-[520px] rounded-full bg-white/[0.025] blur-3xl"
      />
      <div className="relative mx-auto max-w-[1120px]">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          From image to motion
        </p>
        <h2
          id="steps-heading"
          className="mb-8 text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:mb-10 sm:text-4xl"
        >
          Three steps to motion
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="group min-w-0 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-2.5 transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.04] hover:shadow-[0_24px_64px_-44px_rgba(255,255,255,0.2)] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="relative aspect-[1.7/1] overflow-hidden rounded-xl bg-neutral-900">
                <Image
                  src={step.image}
                  alt={step.alt}
                  width={720}
                  height={420}
                  unoptimized
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-md">
                  STEP {step.number.replace(".", "").padStart(2, "0")}
                </span>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-20 motion-reduce:transition-none" />
              </div>

              <div className="px-2 pb-2 pt-4">
                <h3 className="text-sm font-semibold leading-5 text-white sm:text-base">
                  {step.number} {step.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-neutral-400">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
