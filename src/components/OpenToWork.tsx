import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { gsap, SplitText, MQ } from "@/lib/gsap";
import Magnet from "./bits/Magnet";

const OFFERS = [
  { title: "Internships", text: "Software, AI or robotics teams that want a builder who ships." },
  { title: "Freelance projects", text: "Web apps, SaaS MVPs, ecommerce and automation for real businesses." },
  { title: "Collaborations", text: "Hackathons, open source and Solana ideas worth taking to mainnet." },
];

const OpenToWork = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    let cancelled = false;
    let mm: gsap.MatchMedia | undefined;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const title = section.querySelector<HTMLElement>("[data-title]");
        if (!title) return;
        const split = new SplitText(title, { type: "lines,words", mask: "lines" });
        gsap.from(split.words, {
          yPercent: 110,
          duration: 1,
          ease: "power4.out",
          stagger: 0.06,
          scrollTrigger: { trigger: title, start: "top 85%" },
        });
        gsap.from(section.querySelectorAll("[data-offer]"), {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: section.querySelector("[data-offers]"), start: "top 88%" },
        });
        return () => split.revert();
      });
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section ref={ref} className="px-4 py-20 md:px-6 md:py-28">
      <div className="open-card relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-border px-6 py-14 md:px-14 md:py-20">
        <div className="open-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-exo text-[10px] uppercase tracking-[0.25em] text-accent">
              <span className="status-dot" aria-hidden="true" />
              Available now
            </span>
            <h2
              data-title
              className="max-w-4xl text-balance font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground md:text-7xl"
            >
              Open for projects <span className="text-primary">and internships.</span>
            </h2>
            <p className="max-w-xl text-pretty font-body text-sm leading-relaxed text-muted-foreground md:text-base">
              Remote or in Nigeria. I reply within a day, usually faster on WhatsApp.
            </p>
          </div>

          <ul data-offers className="grid gap-4 md:grid-cols-3">
            {OFFERS.map((o) => (
              <li
                key={o.title}
                data-offer
                className="flex flex-col gap-2 rounded-2xl border border-border bg-background/60 p-5 backdrop-blur transition-colors hover:border-accent/50"
              >
                <span className="font-display text-lg font-bold text-foreground">{o.title}</span>
                <span className="font-body text-sm leading-relaxed text-muted-foreground">{o.text}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <Magnet>
              <a
                href="mailto:adeogunjosephdaniel@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-body text-sm font-semibold text-primary-foreground btn-glow btn-sheen"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </a>
            </Magnet>
            <Magnet>
              <a
                href="https://wa.me/2347016422826"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3.5 font-body text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnet>
            <Link
              to="/contact"
              className="link-underline ml-1 font-body text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Or use the contact form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpenToWork;
