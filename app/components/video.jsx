'use client';

import React, { useState } from 'react';

export default function VideoSection() {
  const [v2vMode, setV2vMode] = useState('blend');
  const [v2vFile1, setV2vFile1] = useState('No file chosen');
  const [v2vFile2, setV2vFile2] = useState('No file chosen');
  const [v2vPrompt, setV2vPrompt] = useState('');
  const [v2vEffect, setV2vEffect] = useState('Style Transfer');
  const [v2vStrength, setV2vStrength] = useState(70);
  const [splitPos, setSplitPos] = useState(50);

  return (
    <section
      id="v2v"
      className="relative overflow-hidden border-t border-white/10 bg-[#050508] py-20 lg:py-28"
    >
      <img
        src="/bgVidtoVid.jpeg"
        alt="Background texture"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 text-center lg:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Video-to-Video & AI Video Editing
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-zinc-950/80 p-6 backdrop-blur-md lg:grid-cols-12 lg:p-8">
          {/* LEFT SIDE */}
          <div className="space-y-5 lg:col-span-5">
            <div className="inline-flex rounded-full border border-white/10 bg-black p-1">
              <button
                type="button"
                onClick={() => setV2vMode('blend')}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  v2vMode === 'blend'
                    ? 'border border-indigo-500 bg-indigo-500/20 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Video + Video
              </button>
              <button
                type="button"
                onClick={() => setV2vMode('edit')}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  v2vMode === 'edit'
                    ? 'border border-indigo-500 bg-indigo-500/20 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Edit Video
              </button>
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-5 py-6 text-center transition hover:border-indigo-500/60">
              <span className="text-sm font-semibold text-white">Upload your video</span>
              <span className="mt-1 text-xs text-zinc-400">MP4, WEBM or MOV</span>
              <div className="mt-3 flex items-center gap-3">
                <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black">
                  Choose File
                </span>
                <span className="max-w-[140px] truncate text-xs text-zinc-300">{v2vFile1}</span>
              </div>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => setV2vFile1(e.target.files?.[0]?.name || 'No file chosen')}
                className="hidden"
              />
            </label>

            {v2vMode === 'blend' && (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-5 py-6 text-center transition hover:border-indigo-500/60">
                <span className="text-sm font-semibold text-white">Upload a reference video</span>
                <span className="mt-1 text-xs text-zinc-400">Its look is blended into yours</span>
                <div className="mt-3 flex items-center gap-3">
                  <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black">
                    Choose File
                  </span>
                  <span className="max-w-[140px] truncate text-xs text-zinc-300">{v2vFile2}</span>
                </div>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setV2vFile2(e.target.files?.[0]?.name || 'No file chosen')}
                  className="hidden"
                />
              </label>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">Prompt</label>
              <textarea
                rows={3}
                value={v2vPrompt}
                onChange={(e) => setV2vPrompt(e.target.value)}
                placeholder="Describe the change you want..."
                className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {['Style Transfer', 'Change Background', 'Slow Motion', 'Upscale 4K'].map((effect) => (
                <button
                  key={effect}
                  type="button"
                  onClick={() => setV2vEffect(effect)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    v2vEffect === effect
                      ? 'border-indigo-500 bg-indigo-500/20 text-white'
                      : 'border-white/15 bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  {effect}
                </button>
              ))}
            </div>

            <div>
              <div className="mb-2 flex justify-between text-xs text-zinc-300">
                <span>Strength {v2vStrength}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={v2vStrength}
                onChange={(e) => setV2vStrength(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-700 accent-indigo-500"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                alert(`Transforming video with ${v2vEffect} at ${v2vStrength}% strength!`)
              }
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90"
            >
              ✦ Transform Video
            </button>
          </div>

          {/* RIGHT SIDE: Before / After Slider */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black sm:h-[440px]">
              <video
                src="/car-low.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
              >
                <video
                  src="/car-high.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="absolute left-4 top-4 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                Before
              </span>
              <span className="absolute right-4 top-4 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                After
              </span>

              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/80"
                style={{ left: `${splitPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-indigo-500 text-xs font-bold text-white shadow-lg">
                  ↔
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={splitPos}
                onChange={(e) => setSplitPos(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <p className="mt-3 text-xs font-medium text-zinc-400">
              Demo preview · drag to compare
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}