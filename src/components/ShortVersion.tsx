import { useEffect, useRef } from "react";
import { gsap, MQ } from "@/lib/gsap";
import ScrollRevealText from "./bits/ScrollRevealText";
import CountUp from "./bits/CountUp";
import picOne from "@/assets/zion-pic1.png";
import picTwo from "@/assets/zion-pic4.png";
import picThree from "@/assets/zion-pic7.png";

const FACTS = [
  { label: "Based in", value: "Abeokuta, Nigeria" },
  { label: "Studying", value: "B.Eng Mechatronics, Year 3" },
  { label: "Building", value: "Ingenium AI and Zion Robotics" },
  { label: "Latest", value: "MedCheck on Solana devnet" },
];

const STATS = [
  { to: 10, suffix: "+", label: "Projects shipped" },
  { to: 5, label: "Hackathons" },
  { to: 3, prefix: "Top ", label: "Inter-Varsity Competition" },
  { to: 2, label: "Universities" },
];

const PHOTOS = [
  { src: picOne, alt: "Illustrated portrait of Daniel in a pink hoodie", speed: -18, cls: "left-0 top-6 w-[52%] rotate-[-4deg] z-10" },
  { src: picTwo, alt: "Illustrated portrait of Daniel in a zip sweater", speed: 14, cls: "right-0 top-0 w-[46%] rotate-[5deg] z-20" },
  { src: picThree, alt: "Illustrated portrait of Daniel", speed: -32, cls: "left-[22%] bottom-0 w-[44%] rotate-[2deg] z-30" },
];

const ShortVersion = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      // Huge outline word sliding across the back of the section.
      gsap.fromTo(
        section.querySelector("[data-ghost]"),
        { xPercent: 8 },
        {
          xPercent: -38,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      // Each photo floats at its own speed for depth.
      section.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed || 0);
        gsap.fromTo(
          el,
          { yPercent: -speed / 2 },
          {
            yPercent: speed / 2,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Facts flow in one after another.
      gsap.from(section.querySelectorAll("[data-fact]"), {
        x: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: section.querySelector("[data-facts]"), start: "top 85%" },
      });

      gsap.from(section.querySelectorAll("[data-stat]"), {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: section.querySelector("[data-stats]"), start: "top 90%" },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-24 md:py-36">
      <div
        data-ghost
        aria-hidden="true"
        className="ghost-text pointer-events-none absolute left-0 top-10 whitespace-nowrap font-display text-[22vw] font-extrabold uppercase leading-none md:top-16"
      >
        The short version
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div className="relative mx-auto h-[380px] w-full max-w-[420px] md:h-[560px] md:max-w-none">
          {PHOTOS.map((p) => (
            <div key={p.alt} data-speed={p.speed} className={`absolute ${p.cls}`}>
              <div className="photo-frame overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl">
                <img src={p.src} alt={p.alt} className="aspect-[3/4] w-full rounded-xl object-cover" loading="lazy" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <p className="font-exo text-xs uppercase tracking-[0.3em] text-accent">The short version</p>
            <ScrollRevealText
              className="text-balance font-display text-2xl font-bold leading-snug text-foreground md:text-4xl"
              text="I'm Daniel, a Year 3 Mechatronics student and full-stack developer. I ship AI products, Solana programs and client sites. Web pays for the robots. The robots are the point."
              highlight={["Daniel", "Solana", "robots"]}
            />
          </div>

          <dl data-facts className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {FACTS.map((f) => (
              <div key={f.label} data-fact className="flex flex-col gap-1 bg-card px-5 py-4">
                <dt className="font-exo text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{f.label}</dt>
                <dd className="font-body text-sm font-semibold text-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div data-stats className="relative mx-auto mt-20 grid max-w-7xl grid-cols-2 gap-8 border-t border-border pt-10 md:mt-28 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} data-stat className="flex flex-col gap-2">
            <CountUp
              to={s.to}
              prefix={s.prefix}
              suffix={s.suffix}
              className="font-display text-4xl font-extrabold text-foreground md:text-6xl"
            />
            <span className="font-body text-xs text-muted-foreground md:text-sm">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShortVersion;
