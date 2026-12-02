"use client";

import Image from "next/image";
import { useState } from "react";
import type { PhotoMeta } from "@/data/photos";
import Lightbox from "./lightbox";

interface MasonryGalleryProps {
  photos: PhotoMeta[];
}

export default function MasonryGallery({ photos }: MasonryGalleryProps) {
  const [selected, setSelected] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <p className="rounded-sm border border-ink-3 bg-ink-2 p-10 text-center text-sm text-mist">
        More photographs are being prepared for this collection.
      </p>
    );
  }

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((photo, index) => (
          <div key={`${photo.src}-${index}`} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Open photograph: ${photo.alt}`}
              className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-sm bg-ink-3"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 30vw"
                quality={80}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          </div>
        ))}
      </div>

      {selected !== null ? (
        <Lightbox
          photos={photos}
          index={selected}
          onClose={() => setSelected(null)}
          onNavigate={setSelected}
        />
      ) : null}
    </>
  );
}
