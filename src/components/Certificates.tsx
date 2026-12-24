import { useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { certificates } from "@/data/recognition";
import BadgeLightbox from "./BadgeLightbox";

interface CertificatesProps {
  eyebrow?: string;
  title?: string;
}

const Certificates = ({ eyebrow = "Proof of work", title = "Certificates" }: CertificatesProps) => {
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div className="reveal-blur flex flex-col gap-2">
          <p className="font-exo text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">{title}</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map((c, i) => (
            <article
              key={c.id}
              className={`reveal-blur reveal-delay-${i} cert-card group flex flex-col overflow-hidden rounded-3xl border border-border bg-card`}
            >
              <button
                type="button"
                onClick={() => setOpen({ src: c.image, alt: `${c.title} certificate` })}
                className="relative flex h-72 items-center justify-center overflow-hidden bg-muted/30 p-6 md:h-80"
                aria-label={`View ${c.title} certificate full size`}
              >
                <img
                  src={c.image}
                  alt={`${c.title} certificate issued to Daniel Adeogun`}
                  loading="lazy"
                  className={`max-h-full rounded-lg shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    c.orientation === "landscape" ? "w-full object-contain" : "h-full object-contain"
                  }`}
                />
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-exo text-[10px] uppercase tracking-widest text-accent">
                    {c.kind}
                  </span>
                  <span className="font-exo text-[11px] text-muted-foreground">{c.date}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">{c.title}</h3>
                <p className="font-body text-xs text-primary">{c.issuer}</p>
                <p className="font-body text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-1 pt-2 font-body text-sm text-accent transition-colors hover:text-foreground"
                  >
                    {c.link.replace("https://", "")}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {open && <BadgeLightbox src={open.src} alt={open.alt} onClose={() => setOpen(null)} />}
    </section>
  );
};

export default Certificates;
