'use client';

import React, { useState } from 'react';

export default function Generator() {
  const presets = [
    {
      id: 1,
      title: 'Neon Drive',
      prompt: 'Sports car speeding through rain-soaked neon city streets, tracking shot...',
      thumbnail: '/vg3.jpeg',
      media: '/Sports_car_accelerating_down_street_e6de06c4.mp4',
    },
    {
      id: 2,
      title: 'Ocean Turtle',
      prompt: 'Underwater sunlight beams, sea turtle glides smoothly toward the lens...',
      thumbnail: '/vg1.jpeg',
      media: '/turtle.mp4',
    },
    {
      id: 3,
      title: 'Night Portrait',
      prompt: 'Close-up of a stylish young Korean man smiling and signing his signature on the camera lens...',
      thumbnail: '/vg2.jpeg',
      media: '/Man_signing_camera_lens_cc6d94ff.mp4',
    },
  ];

  const [selectedMedia, setSelectedMedia] = useState(presets[0].media);
  const [prompt, setPrompt] = useState(presets[0].prompt);
  const [camera, setCamera] = useState('Dolly in');
  const [aspect, setAspect] = useState('16:9');
  const [duration, setDuration] = useState('8 sec');
  const [fileName, setFileName] = useState('No file chosen');

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const previewUrl = URL.createObjectURL(file);
      setSelectedMedia(previewUrl);
    }
  };

  return (
    <section
      id="studio"
      className="relative overflow-hidden border-t border-white/10 bg-[#050508] py-20 lg:py-28"
    >
      <img
        src="/bgVidtoVid.jpeg"
        alt="Background texture"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 text-center lg:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            One image. One prompt. One film.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT SIDE */}
          <div className="space-y-6 lg:col-span-5">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-6 py-8 text-center transition hover:border-indigo-500/60 hover:bg-white/[0.05]">
              <span className="text-sm font-semibold text-white">Drop your image here</span>
              <span className="mt-1 text-xs text-zinc-400">
                or browse files · JPG, PNG, WEBP up to 20 MB
              </span>
              <div className="mt-4 flex items-center gap-3">
                <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black">
                  Choose File
                </span>
                <span className="max-w-[160px] truncate text-xs text-zinc-300">{fileName}</span>
              </div>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium text-zinc-200">Prompt</label>
                <button
                  type="button"
                  onClick={() =>
                    setPrompt(
                      `${prompt} Smooth ${camera.toLowerCase()}, natural lighting, ultra-detailed 4K cinematic film.`
                    )
                  }
                  className="text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                >
                  ✦ Enhance prompt
                </button>
              </div>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the motion you want..."
                className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {['Dolly in', 'Orbit', 'Pan', 'Zoom out'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCamera(item)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                    camera === item
                      ? 'border-indigo-500 bg-indigo-500/20 text-white'
                      : 'border-white/15 bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex gap-2">
                {['16:9', '9:16', '1:1'].map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspect(ratio)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      aspect === ratio
                        ? 'border-indigo-500 bg-indigo-500/20 text-white'
                        : 'border-white/15 bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {['4 sec', '8 sec'].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setDuration(sec)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      duration === sec
                        ? 'border-indigo-500 bg-indigo-500/20 text-white'
                        : 'border-white/15 bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                alert(`Generating ${duration} (${aspect}) video with "${camera}" motion!`)
              }
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90"
            >
              ✦ Generate Video
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
              {selectedMedia.endsWith('.mp4') ? (
                <video
                  key={selectedMedia}
                  src={selectedMedia}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-[340px] w-full object-cover sm:h-[400px]"
                />
              ) : (
                <img
                  src={selectedMedia}
                  alt="Preview"
                  className="h-[340px] w-full object-cover sm:h-[400px]"
                />
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-medium text-zinc-400">
                Preview · 4K · {aspect} · {duration}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {presets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedMedia(item.media);
                    setPrompt(item.prompt);
                    setFileName('No file chosen');
                  }}
                  className={`overflow-hidden rounded-xl border transition ${
                    selectedMedia === item.media
                      ? 'border-indigo-500 ring-2 ring-indigo-500/40'
                      : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-16 w-full object-cover sm:h-20"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}