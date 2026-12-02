"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { PhotoMeta } from "@/data/photos";

interface LightboxProps {
  photos: PhotoMeta[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  wedding: "Wedding Photography",
  "pre-weddings": "Pre-Wedding Photography",
  portrait: "Portrait Photography",
  fashion: "Fashion Photography",
  event: "Event Photography",
};

export default function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const photo = photos[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => {
      if (photos.length === 0) return;
      onNavigate(((next % photos.length) + photos.length) % photos.length);
    },
    [photos.length, onNavigate],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, index, onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  if (!photo) return null;

  const goTo = (next: number) => {
    if (next < 0) return go(photos.length - 1);
    if (next >= photos.length) return go(0);
    go(next);
  };

  const categoryLabel =
    photo.categories.length > 0
      ? CATEGORY_LABELS[photo.categories[0]] ?? "Photography"
      : "Photography";

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink"
      role="dialog"
      aria-modal="true"
      aria-label="Photography photo viewer"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label="Close photo viewer"
        className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ink-3 bg-ink-3 text-ivory transition-colors hover:border-gold hover:text-gold-2 sm:right-8 sm:top-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {index > 0 ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            goTo(index - 1);
          }}
          aria-label="Previous photograph"
          className="absolute top-1/2 left-3 z-10 -translate-y-1/2 sm:left-6"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink-3 bg-ink-3 text-ivory transition-colors hover:border-gold hover:text-gold-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </span>
        </button>
      ) : null}

      {index < photos.length - 1 ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            goTo(index + 1);
          }}
          aria-label="Next photograph"
          className="absolute top-1/2 right-3 z-10 -translate-y-1/2 sm:right-6"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink-3 bg-ink-3 text-ivory transition-colors hover:border-gold hover:text-gold-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </button>
      ) : null}

      <figure className="relative z-0 h-[82vh] w-full max-w-5xl px-16 sm:px-24">
        <div
          className="relative h-full w-full"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStartX.current = touch.clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const touch = event.changedTouches[0];
            const delta = touch.clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 48) {
              if (delta < 0) goTo(index + 1);
              else goTo(index - 1);
            }
          }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            quality={90}
            className="object-contain"
          />
        </div>
        <figcaption className="mt-5 text-center text-xs tracking-[0.22em] text-mist uppercase">
          {categoryLabel} — {String(index + 1).padStart(2, "0")} /{" "}
          {String(photos.length).padStart(2, "0")}
        </figcaption>
      </figure>
    </div>
  );
}
