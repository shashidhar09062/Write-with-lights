interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      <p className="text-xs font-semibold tracking-[0.32em] text-gold uppercase">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl leading-[1.08] text-ivory sm:text-5xl">{title}</h2>
      {lede ? <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">{lede}</p> : null}
    </div>
  );
}
