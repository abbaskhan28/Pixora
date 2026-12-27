"use client";

import Link from "next/link";
import { ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";

const GRID_SPACING = 24;
const SQUARE_SIZE = 3;

export default function FirstSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prompt, setPrompt] = useState("");
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const addImages = (files: FileList | File[]) => {
    const fileList = Array.from(files);
    const images = fileList.filter((file) => file.type.startsWith("image/"));

    if (images.length > 0) {
      setSelectedImages((currentImages) => [...currentImages, ...images]);
    }

    setUploadError(
      images.length < fileList.length ? "Choose image files only." : null,
    );
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.currentTarget.files?.length) {
      addImages(event.currentTarget.files);
    }

    event.currentTarget.value = "";
  };

  const handleImageDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (event.dataTransfer.files.length > 0) {
      addImages(event.dataTransfer.files);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (
      !(event.relatedTarget instanceof Node) ||
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      setIsDragging(false);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!section || !canvas || !context) {
      return;
    }

    let width = 0;
    let height = 0;
    let glow = 0;
    let targetGlow = 0;
    let pointerX = -1;
    let pointerY = -1;
    let animationFrame: number | null = null;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const draw = () => {
      animationFrame = null;
      glow += (targetGlow - glow) * 0.2;

      if (Math.abs(targetGlow - glow) < 0.01) {
        glow = targetGlow;
      }

      context.clearRect(0, 0, width, height);

      const columns = Math.ceil(width / GRID_SPACING);
      const rows = Math.ceil(height / GRID_SPACING);
      const hoveredColumn = Math.round(
        (pointerX - GRID_SPACING / 2) / GRID_SPACING,
      );
      const hoveredRow = Math.round(
        (pointerY - GRID_SPACING / 2) / GRID_SPACING,
      );

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const isHovered = column === hoveredColumn && row === hoveredRow;
          const opacity = isHovered ? 0.3 + glow * 0.22 : 0.3;
          const x = GRID_SPACING / 2 + column * GRID_SPACING;
          const y = GRID_SPACING / 2 + row * GRID_SPACING;

          context.fillStyle = `rgba(246, 247, 255, ${opacity})`;

          if (isHovered && glow > 0) {
            context.shadowColor = "rgba(224, 229, 255, 0.32)";
            context.shadowBlur = 5 * glow;
          } else {
            context.shadowBlur = 0;
          }

          context.fillRect(
            x - SQUARE_SIZE / 2,
            y - SQUARE_SIZE / 2,
            SQUARE_SIZE,
            SQUARE_SIZE,
          );
        }
      }

      context.shadowBlur = 0;

      if (!reducedMotion && Math.abs(targetGlow - glow) >= 0.01) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const scheduleDraw = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const resizeCanvas = () => {
      const bounds = section.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      scheduleDraw();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      const bounds = section.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
      targetGlow = 1;
      scheduleDraw();
    };

    const handlePointerLeave = () => {
      targetGlow = 0;
      scheduleDraw();
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(section);
    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", handlePointerLeave);
    resizeCanvas();

    return () => {
      resizeObserver.disconnect();
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <main
      ref={sectionRef}
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#050505] px-5 pb-16 pt-[76px] text-white sm:px-8"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_12%,rgba(5,5,5,0.42)_100%)]"
      />

      <div className="relative mt-10 z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/65 sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
          The creative space by Pixora
        </p>

        <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-7xl">
          Give your ideas
          <br className="hidden sm:block" /> room to{" "}
          <span className="text-white/55">glow.</span>
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
          A calmer canvas for your boldest ideas. Explore a new way to create
          with Pixora.
        </p>

        <div className="mt-9 grid w-full max-w-3xl grid-cols-1 gap-3 text-left md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-white/12 bg-black/70 p-4 backdrop-blur-md transition-colors duration-300 focus-within:border-white/30 sm:p-5">
            <label
              htmlFor="pixora-prompt"
              className="mb-3 block text-xs font-medium uppercase tracking-[0.16em] text-white/55"
            >
              Your prompt
            </label>
            <textarea
              id="pixora-prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.currentTarget.value)}
              placeholder="Describe the video speech you have in mind..."
              rows={4}
              className="min-h-28 w-full resize-y bg-transparent text-sm leading-6 text-white outline-none placeholder:text-white/30 focus-visible:outline-none"
            />
            <p className="mt-2 text-xs text-white/35">
              Add as much detail as you like.
            </p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-black/70 p-4 backdrop-blur-md sm:p-5">
            <p
              id="pixora-images-label"
              className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-white/55"
            >
              Reference images
            </p>
            <div
              role="group"
              aria-labelledby="pixora-images-label"
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={handleDragLeave}
              onDrop={handleImageDrop}
              className={`flex min-h-28 flex-col items-center justify-center rounded-xl border border-dashed px-3 py-4 text-center transition-colors duration-200 ${
                isDragging
                  ? "border-white/60 bg-white/[0.08]"
                  : "border-white/20 bg-white/[0.02]"
              }`}
            >
              <ImagePlus
                aria-hidden="true"
                size={20}
                className="mb-2 text-white/65"
              />
              <p className="text-sm text-white/70">Drop images here</p>
              <span className="my-1 text-xs text-white/35">or</span>
              <label
                htmlFor="pixora-image-upload"
                className="cursor-pointer text-xs font-medium text-white underline decoration-white/35 underline-offset-4 transition-colors hover:text-white/75"
              >
                Browse files
              </label>
              <input
                id="pixora-image-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="sr-only"
              />
            </div>

            {uploadError && (
              <p role="alert" className="mt-3 text-xs text-white/75">
                {uploadError}
              </p>
            )}

            {selectedImages.length > 0 && (
              <ul
                aria-label="Selected reference images"
                className="mt-3 flex max-h-24 flex-col gap-1.5 overflow-y-auto"
              >
                {selectedImages.map((image, index) => (
                  <li
                    key={`${image.name}-${image.lastModified}-${index}`}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.06] px-2.5 py-2 text-xs text-white/70"
                  >
                    <span className="min-w-0 truncate">{image.name}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${image.name}`}
                      onClick={() =>
                        setSelectedImages((currentImages) =>
                          currentImages.filter(
                            (_, imageIndex) => imageIndex !== index,
                          ),
                        )
                      }
                      className="shrink-0 rounded p-1 text-white/45 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <X aria-hidden="true" size={14} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:w-auto">
          <Link
            href="/pricing"
            className="text-sm font-medium text-white/75 underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore Pixora
          </Link>
          <Link
            href="/resources"
            className="text-sm font-medium text-white/55 transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Discover more
          </Link>
        </div>
      </div>

      <p className="absolute bottom-7 z-10 text-[10px] font-medium uppercase tracking-[0.24em] text-white/30 sm:bottom-8">
        Create something only you can imagine
      </p>
    </main>
  );
}
