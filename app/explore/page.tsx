'use client';

import { useState } from 'react';
import Link from 'next/link';

const categories = ['All', 'Image-to-Video', 'Video-to-Video', 'Portraits'];

const templates = [
  {
    id: 1,
    title: 'Neon Drive',
    category: 'Image-to-Video',
    prompt: 'Sports car speeding through rain-soaked neon city streets, tracking shot, 4K',
    media: '/Sports_car_accelerating_down_street_e6de06c4.mp4',
    poster: '/vg3.jpeg',
    type: 'video',
    duration: '8s',
  },
  {
    id: 2,
    title: 'Night Portrait',
    category: 'Portraits',
    prompt: 'Close-up of a stylish young Korean man smiling and signing on the camera lens',
    media: '/Man_signing_camera_lens_cc6d94ff.mp4',
    poster: '/vg2.jpeg',
    type: 'video',
    duration: '6s',
  },
  {
    id: 3,
    title: 'Cyberpunk Car V2V',
    category: 'Video-to-Video',
    prompt: 'Transform street footage into glowing neon cyberpunk city with heavy rain',
    media: '/car-high.mp4',
    poster: '/vg3.jpeg',
    type: 'video',
    duration: '5s',
  },
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Filter logic (JS Section 11 ka real-world use!)
  const filteredTemplates = templates.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.prompt.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyPrompt = (id: number, promptText: string) => {
    navigator.clipboard.writeText(promptText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <main className="min-h-screen bg-black px-6 pb-20 pt-28 text-white lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading + Search */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Explore</h1>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              Community ki best AI videos aur prompts dekhein. Kisi bhi template ka prompt copy karein aur foran banana shuru karein.
            </p>
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prompts or styles..."
            className="w-full rounded-xl border border-white/15 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-500 md:w-72"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                activeCategory === cat
                  ? 'border-indigo-500 bg-indigo-500/20 text-white'
                  : 'border-white/15 bg-white/5 text-zinc-400 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition hover:border-indigo-500/50"
            >
              {/* Media Preview */}
              <div className="relative h-56 w-full overflow-hidden bg-black">
                <video
                  src={item.media}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                  {item.category}
                </span>
                <span className="absolute right-3 top-3 rounded-md bg-black/70 px-2 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur">
                  {item.duration}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-4">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {item.prompt}
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(item.id, item.prompt)}
                    className="flex-1 rounded-lg border border-white/15 bg-white/5 py-2 text-xs font-medium text-white transition hover:bg-white/10"
                  >
                    {copiedId === item.id ? '✓ Copied!' : 'Copy Prompt'}
                  </button>
                  <Link
                    href="/#studio"
                    className="flex-1 rounded-lg bg-indigo-600 py-2 text-center text-xs font-medium text-white transition hover:bg-indigo-500"
                  >
                    Try in Studio
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div className="mt-16 text-center text-sm text-zinc-500">
            Is search ya category ke liye koi template nahi mila.
          </div>
        )}
      </div>
    </main>
  );
}