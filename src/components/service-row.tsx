import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/business";
import { photoCategories } from "@/data/photos";

export default function ServiceRow({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const photo = photoCategories[service.category].photos[0];
  const reversed = index % 2 === 1;

  return (
    <div className="grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-2 lg:gap-14 lg:px-12">
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-3 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            quality={80}
            className="object-cover"
          />
        ) : null}
      </div>
      <div className={`flex flex-col justify-center ${reversed ? "lg:order-1" : ""}`}>
        <p className="text-xs font-semibold tracking-[0.32em] text-gold uppercase">
          Service 0{index + 1}
        </p>
        <h3 className="mt-4 font-serif text-3xl text-ivory sm:text-4xl">{service.title}</h3>
        <p className="mt-4 text-base leading-relaxed text-mist">{service.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {service.highlights.map((highlight) => (
            <li key={highlight} className="rounded-full border border-ink-3 px-4 py-2 text-xs text-ivory">
              {highlight}
            </li>
          ))}
        </ul>
        <Link
          href={service.studioRoute}
          className="mt-8 inline-flex h-12 w-fit items-center justify-center rounded-sm border border-ink-3 px-6 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
        >
          View Service
        </Link>
      </div>
    </div>
  );
}
