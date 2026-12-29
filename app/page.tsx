'use client';

import React, { useState } from 'react';

export default function Home() {
  const presets = [
    {
      id: 1,
      title: 'Alpine Lake',
      prompt: 'Golden light drifts across the peaks, water ripples gently, camera glides forward...',
      media: '/hero-bg.jpeg', // yahan apni image ya .mp4 video ka path dal dena
    },
    {
      id: 2,
      title: 'Neon Drive',
      prompt: 'Sports car speeding through rain-soaked neon city streets, tracking shot...',
      media: '/panel-1.jpeg',
    },
    {
      id: 3,
      title: 'Ocean Turtle',
      prompt: 'Underwater sunlight beams, sea turtle glides smoothly toward the lens...',
      media: '/panel-2.jpeg',
    },
    {
      id: 4,
      title: 'Night Portrait',
      prompt: 'Wind softly moves hair under city bokeh lights, slow cinematic dolly in...',
      media: '/panel-3.jpeg',
    },
  ];

  const [selectedMedia, setSelectedMedia] = useState(presets[0].media);
  const [prompt, setPrompt] = useState(presets[0].prompt);
  const [camera, setCamera] = useState('Dolly in');
  const [aspect, setAspect] = useState('16:9');
  const [duration, setDuration] = useState('8 sec');
  const [fileName, setFileName] = useState('No file chosen');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const previewUrl = URL.createObjectURL(file);
      setSelectedMedia(previewUrl);
    }
  };
  return (
    <main className="min-h-screen bg-black text-white">
      {/* ================= 1. NAVBAR ================= */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#home" className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-sm shadow-lg shadow-indigo-500/20">
              ✦
            </span>
            <span>PIXORA</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <a href="#home" className="text-white transition hover:text-white">Home</a>
            <a href="#about" className="transition hover:text-white">Explore</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
            <a href="#creations" className="transition hover:text-white">My Creations</a>
          </nav>

          <button className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20">
            Sign In
          </button>
        </div>
      </header>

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
              href="#about"
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:opacity-90"
            >
              Start Creating
            </a>
            <a
              href="#about"
              className="rounded-xl border border-white/25 bg-black/40 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

    {/* ================= 3. NEXT SECTION (Bring Your Images to Life) ================= */}
      <section
        id="about"
        className="relative flex min-h-[85vh] items-center overflow-hidden border-t border-white/10 bg-black py-16 lg:py-24"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1.5px, transparent 1.5px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-12 px-6 lg:flex-row lg:px-10">
          {/* Left Side: Badi Heading + Description */}
          <div className="min-w-0 flex-1">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-grey sm:text-5xl lg:text-6xl">
              Bring Your Images to Life.
            </h2>
            <p className="mt-6 max-w-1xl text-base leading-relaxed text-grey-200 sm:text-lg">
              Pixora is a next-generation AI image-to-video studio designed for
              creators, filmmakers, and storytellers. Simply upload any photo,
              concept artwork, or 3D render, describe the camera movement and
              atmosphere you want, and watch it transform into a smooth,
              cinematic 4K clip ready for Reels, Shorts, and widescreen
              displays in seconds.
            </p>
          </div>

          {/* Right Side: Phone Image (Andar dots 100% band, bahar bilkul kinare tak dots) */}
          <div className="relative flex shrink-0 items-center justify-end lg:w-[44%]">
            {/* Sirf phone ke peeche solid black shield taake screen ke andar dots na dikhein */}
            <div className="pointer-events-none absolute right-[12%] top-[7%] h-[86%] w-[240px] rounded-[2.6rem] bg-black sm:w-[270px] lg:w-[300px]" />

            <img
              src="/phone_hero.jpeg"
              alt="Pixora Reels Preview"
              className="relative h-[460px] w-auto max-w-none object-contain mix-blend-lighten sm:h-[520px] lg:h-[580px]"
            />
          </div>
        </div>
      </section>

      {/* ================= 4. VIDEO GENERATION STUDIO SECTION ================= */}
      <section
        id="studio"
        className="border-t border-white/10 bg-[#050508] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Heading */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              One image. One prompt. One film.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT SIDE: Upload + Prompt + Controls */}
            <div className="space-y-6 lg:col-span-5">
              {/* Upload Box */}
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-6 py-8 text-center transition hover:border-indigo-500/60 hover:bg-white/[0.05]">
                <span className="text-sm font-semibold text-white">
                  Drop your image here
                </span>
                <span className="mt-1 text-xs text-zinc-400">
                  or browse files · JPG, PNG, WEBP up to 20 MB
                </span>
                <div className="mt-4 flex items-center gap-3">
                  <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black">
                    Choose File
                  </span>
                  <span className="max-w-[160px] truncate text-xs text-zinc-300">
                    {fileName}
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {/* Prompt Input */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium text-zinc-200">
                    Prompt
                  </label>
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

              {/* Camera Motion Pills */}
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

              {/* Aspect Ratio & Duration */}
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

              {/* Generate Button */}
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

            {/* RIGHT SIDE: 4K Preview + 4 Thumbnails */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                <img
                  src={selectedMedia}
                  alt="Preview"
                  className="h-[340px] w-full object-cover sm:h-[400px]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-medium text-zinc-400">
                  Preview · 4K · {aspect} · {duration}
                </span>
              </div>

              {/* Clickable Thumbnails */}
              <div className="mt-4 grid grid-cols-4 gap-3">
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
                      src={item.media}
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
      
    </main>
  );
}