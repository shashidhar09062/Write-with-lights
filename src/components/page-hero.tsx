interface PageHeroProps {
  eyebrow: string;
  title: string;
  lede: string;
}

export default function PageHero({ eyebrow, title, lede }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div aria-hidden="true" className="absolute inset-0 bg-ink-3/70" />
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.34em] text-gold uppercase">{eyebrow}</p>
        <div className="mt-5 h-px w-16 bg-gold" aria-hidden="true" />
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{lede}</p>
      </div>
    </section>
  );
}
