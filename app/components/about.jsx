'use client';

export default function About() {
  return (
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
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Bring Your Images to Life.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Pixora is a next-generation AI image-to-video studio designed for
            creators, filmmakers, and storytellers. Simply upload any photo,
            concept artwork, or 3D render, describe the camera movement and
            atmosphere you want, and watch it transform into a smooth,
            cinematic 4K clip ready for Reels, Shorts, and widescreen
            displays in seconds.
          </p>
        </div>

        {/* Right Side: Phone Image */}
        <div className="relative flex shrink-0 items-center justify-end lg:w-[44%]">
          <div className="pointer-events-none absolute right-[12%] top-[7%] h-[86%] w-[240px] rounded-[2.6rem] bg-black sm:w-[270px] lg:w-[300px]" />

          <img
            src="/phone_hero.jpeg"
            alt="Pixora Reels Preview"
            className="relative h-[460px] w-auto max-w-none object-contain mix-blend-lighten sm:h-[520px] lg:h-[580px]"
          />
        </div>
      </div>
    </section>
  );
}