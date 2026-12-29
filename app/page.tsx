'use client';

import React, { useState } from 'react';

export default function Home() {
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
      media: '/turtle.mp4', // yahan .mp4 video ka naam nahi hai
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

  // ================= VIDEO-TO-VIDEO STATES =================
  const v2vPresets = [
    {
      id: 1,
      title: 'Cyberpunk Car',
      before: '/vg3.jpeg',
      after: '/vg3.jpeg',
      prompt: 'Transform street into glowing neon cyberpunk city with heavy rain...',
    },
    {
      id: 2,
      title: 'Ocean Vibe',
      before: '/vg1.jpeg',
      after: '/vg1.jpeg',
      prompt: 'Enhance underwater sunlight beams and vivid coral colors...',
    },
    {
      id: 3,
      title: 'Night Portrait',
      before: '/vg2.jpeg',
      after: '/vg2.jpeg',
      prompt: 'Add dramatic warm bokeh lighting and film grain...',
    },
  ];

  const [v2vMode, setV2vMode] = useState<'blend' | 'edit'>('blend');
  const [v2vFile1, setV2vFile1] = useState('No file chosen');
  const [v2vFile2, setV2vFile2] = useState('No file chosen');
  const [v2vPrompt, setV2vPrompt] = useState('');
  const [v2vEffect, setV2vEffect] = useState('Style Transfer');
  const [v2vStrength, setV2vStrength] = useState(70);
  const [splitPos, setSplitPos] = useState(50);
  const [activeV2vPreset, setActiveV2vPreset] = useState(v2vPresets[0]);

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
    {/* ================= 4. VIDEO GENERATION STUDIO SECTION ================= */}
      <section
        id="studio"
        className="relative overflow-hidden border-t border-white/10 bg-[#050508] py-20 lg:py-28"
      >
        {/* Background Wave Image */}
        <img
          src="/bgVidtoVid.jpeg"
          alt="Background texture"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-3"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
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

              {/* Clickable Thumbnails */}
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
      
      {/* ================= 5. VIDEO-TO-VIDEO & AI EDITING SECTION ================= */}
      <section
        id="v2v"
        className="relative overflow-hidden border-t border-white/10 bg-[#050508] py-20 lg:py-28"
      >
        {/* Wave Background Image */}
        <img
src="/bgVidtoVid.jpeg"
          alt="Background texture"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          {/* Heading */}
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Video-to-Video & AI Video Editing
            </h2>
          </div>

        {/* Main Card */}
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-zinc-950/80 p-6 backdrop-blur-md lg:grid-cols-12 lg:p-8">
            {/* LEFT SIDE: Controls */}
            <div className="space-y-5 lg:col-span-5">
              {/* Mode Toggle */}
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

              {/* Upload Primary Video */}
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-5 py-6 text-center transition hover:border-indigo-500/60">
                <span className="text-sm font-semibold text-white">
                  Upload your video
                </span>
                <span className="mt-1 text-xs text-zinc-400">
                  MP4, WEBM or MOV
                </span>
                <div className="mt-3 flex items-center gap-3">
                  <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black">
                    Choose File
                  </span>
                  <span className="max-w-[140px] truncate text-xs text-zinc-300">
                    {v2vFile1}
                  </span>
                </div>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setV2vFile1(e.target.files?.[0]?.name || 'No file chosen')}
                  className="hidden"
                />
              </label>

              {/* Upload Reference Video (Only in Video + Video mode) */}
              {v2vMode === 'blend' && (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-5 py-6 text-center transition hover:border-indigo-500/60">
                  <span className="text-sm font-semibold text-white">
                    Upload a reference video
                  </span>
                  <span className="mt-1 text-xs text-zinc-400">
                    Its look is blended into yours
                  </span>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black">
                      Choose File
                    </span>
                    <span className="max-w-[140px] truncate text-xs text-zinc-300">
                      {v2vFile2}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setV2vFile2(e.target.files?.[0]?.name || 'No file chosen')}
                    className="hidden"
                  />
                </label>
              )}

              {/* Prompt Box */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-200">
                  Prompt
                </label>
                <textarea
                  rows={3}
                  value={v2vPrompt}
                  onChange={(e) => setV2vPrompt(e.target.value)}
                  placeholder="Describe the change you want..."
                  className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {/* Quick Edit Pills */}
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

              {/* Strength Slider */}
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

              {/* Transform Button */}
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

            {/* RIGHT SIDE: Only Before / After Car Videos Comparison */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black sm:h-[440px]">
                {/* After Video (High Quality - Full Background) */}
                <video
                  src="/car-low.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Before Video (Low Quality - Clipped by Slider) */}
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

                {/* Labels */}
                <span className="absolute left-4 top-4 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                  Before
                </span>
                <span className="absolute right-4 top-4 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                  After
                </span>

                {/* Vertical Divider Line + Knob */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/80"
                  style={{ left: `${splitPos}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-indigo-500 text-xs font-bold text-white shadow-lg">
                    ↔
                  </div>
                </div>

                {/* Invisible Range Input to Drag Smoothly */}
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
    </main>
  );
}