"use client";

import { useMemo, useState } from "react";
import type { PhotoMeta, PhotoCategory } from "@/data/photos";
import MasonryGallery from "./masonry-gallery";

interface PortfolioExplorerProps {
  photos: PhotoMeta[];
  categories: Array<{ slug: string; label: string }>;
}

export default function PortfolioExplorer({ photos, categories }: PortfolioExplorerProps) {
  const [filter, setFilter] = useState<string>("all");

  const visible = useMemo(() => {
    if (filter === "all") return photos;
    return photos.filter((photo) =>
      photo.categories.includes(filter as PhotoCategory),
    );
  }, [photos, filter]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {[{ slug: "all", label: "All" }, ...categories].map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => setFilter(category.slug)}
            aria-pressed={filter === category.slug}
            className={`rounded-sm border px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
              filter === category.slug
                ? "border-gold bg-gold text-ink"
                : "border-ink-3 text-ivory hover:border-gold hover:text-gold-2"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-mist" aria-live="polite">
        Showing {visible.length} of {photos.length} photographs
      </p>
      <div className="mt-10">
        <MasonryGallery photos={visible} />
      </div>
    </div>
  );
}
