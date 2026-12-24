import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { gsap, SplitText, MQ } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

const SOCIALS = [
  { href: "https://github.com/zion-robotics", label: "GitHub" },
  { href: "https://www.linkedin.com/in/adeogun-daniel-joseph-5895783a3/", label: "LinkedIn" },
  { href: "https://wa.me/2347016422826", label: "WhatsApp" },
  { href: "mailto:adeogunjosephdaniel@gmail.com", label: "Email" },
];

const useLagosTime = () => {
  const format = () =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const time = useLagosTime();

  useEffect(() => {
    const footer = ref.current;
    if (!footer) return;
    let cancelled = false;
    let mm: gsap.MatchMedia | undefined;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const mark = footer.querySelector<HTMLElement>("[data-wordmark]");
        if (!mark) return;
        const split = new SplitText(mark, { type: "chars", mask: "chars" });
        gsap.from(split.chars, {
          yPercent: 100,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.04,
          scrollTrigger: { trigger: mark, start: "top 95%" },
        });
        return () => split.revert();
      });
    });
    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-8 pt-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="flex max-w-xl flex-col gap-4">
            <p className="font-exo text-xs uppercase tracking-[0.3em] text-accent">{"What's next"}</p>
            <h2 className="text-balance font-display text-3xl font-bold leading-tight text-foreground md:text-5xl">
              Got an idea that needs to move? Let&apos;s build it.
            </h2>
          </div>
          <a
            href="mailto:adeogunjosephdaniel@gmail.com"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-border bg-background px-5 py-3 font-body text-sm font-semibold text-foreground transition-colors hover:border-accent"
          >
            adeogunjosephdaniel@gmail.com
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-border pt-10 md:grid-cols-4">
          <nav aria-label="Footer" className="flex flex-col gap-3">
            <p className="font-exo text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Navigate</p>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="link-underline w-fit font-body text-sm text-foreground">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="font-exo text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Elsewhere</p>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group inline-flex w-fit items-center gap-1 font-body text-sm text-foreground"
              >
                <span className="link-underline">{s.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-exo text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Currently</p>
            <p className="font-body text-sm leading-relaxed text-foreground">Year 3, B.Eng Mechatronics at FUNAAB</p>
            <p className="font-body text-sm leading-relaxed text-muted-foreground">Taking MedCheck to mainnet</p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-exo text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Local time</p>
            <p className="font-display text-2xl font-bold text-foreground">
              {time} <span className="font-exo text-xs font-normal text-muted-foreground">WAT</span>
            </p>
            <p className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground">
              <span className="status-dot" aria-hidden="true" />
              Open for work
            </p>
          </div>
        </div>
      </div>

      <div className="px-4" aria-hidden="true">
        <p
          data-wordmark
          className="select-none whitespace-nowrap text-center font-display text-[15.5vw] font-extrabold uppercase leading-[0.8] tracking-tighter text-foreground/[0.12]"
        >
          Zion Robotics
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 border-t border-border px-6 py-6">
        <p className="font-exo text-[11px] text-muted-foreground">
          {"\u00A9"} {new Date().getFullYear()} Daniel Adeogun. Built in Abeokuta.
        </p>
        <button
          type="button"
          onClick={toTop}
          className="group inline-flex items-center gap-2 font-exo text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
        >
          Back to top
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-transform group-hover:-translate-y-1">
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
