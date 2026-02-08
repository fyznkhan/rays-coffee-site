"use client";

import { useEffect, useMemo, useState } from "react";

type Img = { src: string; alt: string };

export default function GalleryPage() {
  const images: Img[] = useMemo(
    () => [
      { src: "/gallery/g1.jpeg", alt: "Gallery 1" },
      { src: "/gallery/g2.jpeg", alt: "Gallery 2" },
      { src: "/gallery/g3.jpeg", alt: "Gallery 3" },
      { src: "/gallery/g4.jpeg", alt: "Gallery 4" },
      { src: "/gallery/g5.webp", alt: "Gallery 5" },
      { src: "/gallery/g6.jpeg", alt: "Gallery 6" },
      { src: "/gallery/g7.webp", alt: "Gallery 7" },
      { src: "/gallery/g8.webp", alt: "Gallery 8" },
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isOpen = activeIndex !== null;
  const active = isOpen ? images[activeIndex] : null;

  function close() {
    setActiveIndex(null);
  }

  function prev() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  }

  function next() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % images.length);
  }

  // ESC + Arrow keys
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeIndex]);

  // Prevent background scroll when modal open
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight text-amber-600">
          Gallery
        </h1>
        <p className="mt-3 text-zinc-600">
          A little look into the coffee, matcha, and cozy vibes.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, idx) => (
            <button
              key={img.src}
              onClick={() => setActiveIndex(idx)}
              className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              aria-label={`Open ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm text-zinc-500">
          Tip: Use keyboard arrows to navigate when an image is open.
        </p>
      </div>

      {/* LIGHTBOX */}
      {isOpen && active && (
        <div className="fixed inset-0 z-50">
          {/* overlay */}
          <button
            className="absolute inset-0 bg-black/70"
            onClick={close}
            aria-label="Close gallery"
          />

          {/* content */}
          <div className="relative z-10 flex h-full items-center justify-center p-4">
            <div className="relative w-full max-w-5xl">
              {/* Close button */}
              <button
                onClick={close}
                className="absolute -top-3 right-0 rounded-full bg-white/90 px-3 py-2 text-sm font-semibold text-zinc-800 shadow hover:bg-white"
                aria-label="Close"
              >
                ✕
              </button>

              {/* Prev/Next */}
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-4 py-3 text-lg font-bold text-zinc-800 shadow hover:bg-white"
                aria-label="Previous image"
              >
                ‹
              </button>

              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-4 py-3 text-lg font-bold text-zinc-800 shadow hover:bg-white"
                aria-label="Next image"
              >
                ›
              </button>

              {/* image */}
              <img
                src={active.src}
                alt={active.alt}
                className="mx-auto max-h-[85vh] w-auto rounded-2xl shadow-2xl"
              />

              {/* caption */}
              <div className="mt-4 text-center text-sm text-white/80">
                {active.alt} • {activeIndex! + 1}/{images.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
