"use client";

import Image from "next/image";
import { useState } from "react";

const categories = [
  "All",
  "Landscape",
  "Travel",
  "Fantasy",
  "Product",
  "Portrait",
] as const;

type Category = (typeof categories)[number];

type Artwork = {
  title: string;
  category: Exclude<Category, "All">;
  image: string;
  alt: string;
  ratio: string;
};

const artworks: Artwork[] = [
  {
    title: "Lunar Outpost",
    category: "Fantasy",
    image: "/gallery-lunar.svg",
    alt: "An astronaut looking toward a blue planet from a moon base",
    ratio: "aspect-[1.5/1]",
  },
  {
    title: "Neon Drive",
    category: "Travel",
    image: "/gallery-neon-drive.svg",
    alt: "A sleek electric car on a rain-soaked neon city street",
    ratio: "aspect-[1.8/1]",
  },
  {
    title: "Dragon Keep",
    category: "Fantasy",
    image: "/gallery-dragon-keep.svg",
    alt: "A dragon circling above a distant mountain stronghold",
    ratio: "aspect-[1.8/1]",
  },
  {
    title: "City Run",
    category: "Travel",
    image: "/gallery-city-run.svg",
    alt: "A runner moving through a city at sunset",
    ratio: "aspect-[1.2/1]",
  },
  {
    title: "Violet Essence",
    category: "Product",
    image: "/gallery-violet-essence.svg",
    alt: "A glass perfume bottle among luminous violet flowers",
    ratio: "aspect-[1.05/1]",
  },
  {
    title: "Night Portrait",
    category: "Portrait",
    image: "/gallery-night-portrait.svg",
    alt: "A woman in a city at night, surrounded by soft lights",
    ratio: "aspect-[1.8/1]",
  },
  {
    title: "Alpine Mirror",
    category: "Landscape",
    image: "/step-lake.svg",
    alt: "Mountain peaks reflected in a quiet alpine lake",
    ratio: "aspect-[1.75/1]",
  },
  {
    title: "Amber Room",
    category: "Product",
    image: "/gallery-amber-room.svg",
    alt: "A sculptural lounge chair in a warmly lit amber interior",
    ratio: "aspect-[1.2/1]",
  },
  {
    title: "Golden Wave",
    category: "Travel",
    image: "/gallery-golden-wave.svg",
    alt: "A surfer riding a golden wave at sunset",
    ratio: "aspect-[1.5/1]",
  },
  {
    title: "Digital Mind",
    category: "Portrait",
    image: "/step-motion.svg",
    alt: "A luminous blue digital face surrounded by a network of light",
    ratio: "aspect-[0.52/1]",
  },
  {
    title: "Glacier Morning",
    category: "Landscape",
    image: "/gallery-glacier.svg",
    alt: "A clear blue lake beneath snow-capped mountain peaks",
    ratio: "aspect-[1.75/1]",
  },
  {
    title: "Pink Signal",
    category: "Portrait",
    image: "/gallery-pink-signal.svg",
    alt: "A fashion portrait illuminated by vivid pink light",
    ratio: "aspect-[2.8/1]",
  },
];

export default function MadeWith() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const visibleArtworks =
    activeCategory === "All"
      ? artworks
      : artworks.filter((artwork) => artwork.category === activeCategory);

  return (
    <section
      id="made-with"
      aria-labelledby="gallery-heading"
      className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden border-t border-white/[0.07] bg-[#0b0c10] px-5 py-20 text-white sm:px-0 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-40 h-[540px] w-[540px] rounded-full bg-violet-300/[0.035] blur-3xl"
      />
      <div className="relative mx-auto w-full sm:w-[80vw] sm:max-w-[1120px]">
        <header className="mb-8 sm:mb-10">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            The Pixora community
          </p>
          <h2
            id="gallery-heading"
            className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl"
          >
            Made with Pixora
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-neutral-400">
            Stills that now breathe, drift and flow.
          </p>
        </header>

        <div
          aria-label="Filter creations by category"
          role="group"
          className="mb-6 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3.5 py-2 text-[11px] leading-4 transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? "border-white/30 bg-white text-black shadow-[0_4px_18px_-8px_rgba(255,255,255,0.5)]"
                    : "border-white/[0.09] bg-white/[0.025] text-neutral-400 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="columns-2 gap-3 sm:gap-4 md:columns-5"
        >
          {visibleArtworks.map((artwork) => (
            <article
              key={artwork.title}
              className="group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl border border-white/[0.07] bg-neutral-900 shadow-[0_16px_44px_-32px_rgba(0,0,0,0.9)] transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:shadow-[0_24px_60px_-32px_rgba(0,0,0,0.85)] motion-reduce:transform-none motion-reduce:transition-none sm:mb-4"
            >
              <div className={`relative ${artwork.ratio}`}>
                <Image
                  src={artwork.image}
                  alt={artwork.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 639px) 45vw, (max-width: 767px) 38vw, (max-width: 1279px) 27vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <h3 className="absolute inset-x-0 bottom-0 px-3 pb-3 pt-10 text-xs font-medium leading-4 text-white sm:text-sm">
                  {artwork.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}