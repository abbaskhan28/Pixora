import Link from "next/link";

type FooterItem = {
  label: string;
  href?: string;
};

const linkGroups: {
  title: string;
  links: FooterItem[];
}[] = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "/" },
      { label: "Explore", href: "/#made-with" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "My Creations", href: "/#made-with" },
      { label: "Presets", href: "/#steps" },
      { label: "Sign In" },
    ],
  },
  {
    title: "Company",
    links: [{ label: "About", href: "/enterprises" }, { label: "Careers" }, { label: "Contact" }],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy" }, { label: "Terms" }, { label: "Licensing" }],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] px-5 pb-16 pt-12 sm:px-0 sm:pb-36 sm:pt-14">
      <div className="mx-auto grid w-full grid-cols-2 gap-x-6 gap-y-8 sm:w-[90vw] md:w-[78vw] md:max-w-[1120px] md:grid-cols-6 md:gap-x-4">
        <div className="col-span-2 sm:col-span-2">
          <Link
            href="/"
            className="inline-flex text-sm font-semibold tracking-[-0.02em] text-white transition-colors hover:text-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-300"
          >
            PIXORA
          </Link>
          <p className="mt-7 text-[11px] leading-5 text-neutral-500">
            &copy; 2026 Pixora. All rights reserved.
          </p>
        </div>

        {linkGroups.map((group) => (
          <nav
            key={group.title}
            aria-label={group.title}
            className="min-w-0"
          >
            <h2 className="mb-2 text-[11px] font-semibold leading-4 text-neutral-200">
              {group.title}
            </h2>
            <ul className="space-y-0.5">
              {group.links.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex py-0.5 text-[11px] leading-4 text-neutral-500 transition-colors duration-200 hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      aria-label={`${item.label}, coming soon`}
                      title="Coming soon"
                      className="inline-flex cursor-default py-0.5 text-[11px] leading-4 text-neutral-600"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}