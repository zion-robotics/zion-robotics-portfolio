import { useEffect, useRef, useState } from "react";
import { stickers } from "@/data/recognition";
import { gsap, MQ } from "@/lib/gsap";
import BadgeLightbox from "./BadgeLightbox";

const TILTS = [-6, 4, -3, 7, -5, 3, -7, 5, -2];

const Stickers = () => {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      // Stickers get "slapped" onto the wall one by one.
      gsap.from(section.querySelectorAll("[data-slap]"), {
        scale: 1.6,
        autoAlpha: 0,
        rotation: () => gsap.utils.random(-30, 30),
        duration: 0.7,
        ease: "back.out(1.8)",
        stagger: { each: 0.08, from: "random" },
        scrollTrigger: { trigger: section.querySelector("[data-wall]"), start: "top 80%" },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div className="reveal-blur flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <p className="font-exo text-xs uppercase tracking-[0.3em] text-accent">Hacktoberfest 2026</p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">Stickers</h2>
          </div>
          <p className="max-w-sm font-body text-sm leading-relaxed text-muted-foreground">
            {stickers.length} badges earned across Hacktoberfest 2026, from the in-person Fest in
            Abeokuta to the Week 4 DEV Challenge.
          </p>
        </div>

        <ul data-wall className="grid grid-cols-3 gap-3 sm:gap-5 md:grid-cols-5 md:gap-6">
          {stickers.map((s, i) => (
            <li key={s.id} data-slap style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}>
              <button
                type="button"
                onClick={() => setOpen({ src: s.image, alt: s.title })}
                className="sticker block w-full overflow-hidden rounded-xl border-[3px] border-foreground/90 bg-card shadow-xl md:rounded-2xl md:border-4"
                aria-label={`View sticker: ${s.title}${s.date ? `, earned ${s.date}` : ""}`}
              >
                <img src={s.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && <BadgeLightbox src={open.src} alt={open.alt} onClose={() => setOpen(null)} />}
    </section>
  );
};

export default Stickers;
