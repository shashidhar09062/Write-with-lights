"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { PhotoMeta } from "@/data/photos";

interface HeroCarouselProps {
  photos: PhotoMeta[];
}

export default function HeroCarousel({ photos }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  const goTo = useCallback(
    (next: number) => setIndex(((next % photos.length) + photos.length) % photos.length),
    [photos.length],
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev]);

  if (photos.length === 0 || !photo) {
    return (
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink-3">
        <div className="absolute inset-0 bg-ink-3" />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <p className="max-w-xl text-center font-serif text-3xl text-ivory">
            Cinematography in every frame.
          </p>
        </div>
      </section>
    );
  }

  const progress = Math.round(((index + 1) / photos.length) * 100);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured photography"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
    >
      {photos.map((item, i) => (
        <div
          key={`${item.src}-${i}`}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== index}
        >
          <Image
            src={item.src}
            alt={i === index ? item.alt : ""}
            fill
            priority={i === 0}
            sizes="100vw"
            quality={90}
            className="object-cover"
          />
        </div>
      ))}

      <div aria-hidden="true" className="absolute inset-0 bg-ink/60" />

      <div className="relative z-10 mx-auto flex h-full flex-col justify-end px-5 pb-40 pt-28 sm:px-10 sm:pb-44">
        <p className="text-xs font-medium tracking-[0.34em] text-ivory/80 uppercase">
          Vijayapura, Karnataka — India
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.04] text-ivory sm:text-6xl lg:text-8xl">
          Every love story,{" "}
          <em className="text-gold-2 italic">written</em> in light.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
          Cinematic weddings, portraits and pre-wedding photography from{" "}
          WRITE WITH LIGHT PHOTOGRAPHY, alongside the academy that teaches
          photographers to master light.
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <a
            href="/contact"
            className="inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
          >
            Enquire Now
          </a>
          <a
            href="/studio"
            className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 bg-ink/30 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase backdrop-blur-sm transition-colors hover:border-gold hover:text-gold-2"
          >
            Explore the Studio
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-1 bg-ink-3/80" aria-hidden="true">
        <div
          className="h-full bg-gold-2 transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="absolute bottom-6 right-5 z-20 flex items-center gap-4 sm:bottom-8 sm:right-8">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous featured photograph"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-3 bg-ink/50 text-ivory transition-colors hover:border-gold hover:text-gold-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose featured photograph">
          {photos.map((item, i) => (
            <button
              key={`${item.src}-${i}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Featured photograph ${i + 1} of ${photos.length}`}
              onClick={() => goTo(i)}
              className={`h-1.5 w-8 rounded-full transition-colors sm:w-10 ${i === index ? "bg-gold-2" : "bg-ink-3"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next featured photograph"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-3 bg-ink/50 text-ivory transition-colors hover:border-gold hover:text-gold-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
