const ROW_ONE = [
  "TypeScript",
  "React",
  "Next.js",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "Node.js",
  "Rust",
  "Anchor",
  "Solana",
];

const ROW_TWO = [
  "Groq",
  "OpenRouter",
  "Claude API",
  "Framer Motion",
  "GSAP",
  "Vercel",
  "Alibaba Cloud",
  "PWA",
  "Chrome MV3",
  "Arduino",
];

const Row = ({ items, reverse }: { items: string[]; reverse?: boolean }) => (
  <div className="marquee-mask flex overflow-hidden">
    <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
          {items.map((item) => (
            <li key={item} className="flex items-center">
              <span className="whitespace-nowrap px-5 font-display text-2xl font-bold uppercase tracking-tight text-foreground/85 md:px-8 md:text-4xl">
                {item}
              </span>
              <span className="h-2 w-2 rotate-45 bg-accent" aria-hidden="true" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

const TechMarquee = () => (
  <section aria-label="Tech stack" className="relative border-y border-border/60 bg-card/30 py-6 md:py-8">
    <div className="flex flex-col gap-4 md:gap-5">
      <Row items={ROW_ONE} />
      <Row items={ROW_TWO} reverse />
    </div>
  </section>
);

export default TechMarquee;
