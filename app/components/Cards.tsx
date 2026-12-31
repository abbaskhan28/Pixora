import Link from "next/link";

type Plan = {
  name: string;
  audience: string;
  price: string;
  features: string[];
  action: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    audience: "For first experiments",
    price: "$0",
    features: [
      "30 credits monthly",
      "720p export",
      "Watermarked videos",
      "Limited motion presets",
    ],
    action: "Start free",
  },
  {
    name: "Creator",
    audience: "For creators and marketers",
    price: "$19",
    features: [
      "600 credits monthly",
      "4K export, no watermark",
      "All motion presets",
      "Priority rendering",
    ],
    action: "Get Creator",
  },
  {
    name: "Studio",
    audience: "For teams and agencies",
    price: "$49",
    features: [
      "2,000 credits monthly",
      "Shared team library",
      "Commercial licence",
      "Priority support",
    ],
    action: "Get Studio",
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  const planId = plan.name.toLowerCase();

  return (
    <article
      id={planId}
      aria-labelledby={`${planId}-title`}
      className={`group relative flex min-h-[300px] flex-col overflow-hidden rounded-2xl border p-6 transition duration-300 ease-out hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none sm:p-7 ${
        plan.featured
          ? "border-white/20 bg-[linear-gradient(150deg,#1b1b22_0%,#111216_70%)] shadow-[0_24px_70px_-44px_rgba(255,255,255,0.25)] md:min-h-[330px]"
          : "border-white/[0.08] bg-[#101114] hover:border-white/20 hover:bg-[#141519] hover:shadow-[0_24px_70px_-48px_rgba(255,255,255,0.18)]"
      }`}
    >
      {plan.featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-52 w-52 rounded-full bg-white/[0.07] blur-3xl"
        />
      )}
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <h3
            id={`${planId}-title`}
            className="text-sm font-semibold tracking-[-0.02em] text-white"
          >
            {plan.name}
          </h3>
          {plan.featured && (
            <span className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 text-[9px] font-medium tracking-wide text-neutral-200">
              MOST POPULAR
            </span>
          )}
        </div>
        <p className="mt-2.5 text-xs leading-5 text-neutral-400">
          {plan.audience}
        </p>
        <p className="mt-5 flex items-baseline gap-1">
          <span className="text-4xl font-semibold leading-none tracking-[-0.06em] text-white">
            {plan.price}
          </span>
          <span className="text-xs font-medium text-neutral-500">/month</span>
        </p>
        <ul className="mt-6 space-y-3 border-t border-white/[0.07] pt-5 text-xs leading-5 text-neutral-300">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${
                  plan.featured ? "bg-white" : "bg-neutral-500"
                }`}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={`/pricing#${planId}`}
        className={`relative mt-6 flex h-11 w-full items-center justify-center rounded-full border text-xs font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white ${
          plan.featured
            ? "border-white bg-white text-black hover:bg-neutral-200"
            : "border-white/[0.1] bg-white/[0.035] text-white hover:border-white/25 hover:bg-white/[0.08]"
        }`}
      >
        {plan.action}
      </Link>
    </article>
  );
}

export default function Pricing() {
  return (
    <section
      id="plans"
      aria-labelledby="plans-heading"
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-[#090a0d] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 left-1/2 -z-10 h-[520px] w-[min(90vw,1000px)] -translate-x-1/2 rounded-full bg-white/[0.035] blur-3xl"
      />
      <div className="mx-auto w-full max-w-[1120px]">
        <header className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              Simple, flexible plans
            </p>
            <h2
              id="plans-heading"
              className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl"
            >
              Choose your pace
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-neutral-400">
            Start creating for free, then upgrade when your ideas need more room
            to move.
          </p>
        </header>
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 md:gap-5">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
