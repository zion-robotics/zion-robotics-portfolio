import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ParticleCanvas from "./ParticleCanvas";
import zionLogo from "@/assets/zion-logo.png";
import { gsap, SplitText, MQ } from "@/lib/gsap";
import Magnet from "./bits/Magnet";
import CircularText from "./bits/CircularText";

const ROLES = ["Web Developer", "Robotics Enthusiast", "AI Builder", "Solana Builder", "SaaS Founder"];

// depth = how far the sticker drifts while you scroll. rot = extra spin.
const STICKERS = [
  { label: "Mechatronics", pos: "left-[4%] top-[14%] md:left-[7%] md:top-[26%]", tilt: -8, depth: 1.2, rot: -12, tone: "bg-accent text-accent-foreground", mobile: true },
  { label: "Fullstack + AI", pos: "right-[4%] top-[14%] md:right-[7%] md:top-[22%]", tilt: 7, depth: 1.5, rot: 14, tone: "bg-primary text-primary-foreground", mobile: true },
  { label: "Ingenium AI", pos: "left-[9%] bottom-[20%]", tilt: 5, depth: 0.8, rot: 10, tone: "bg-card text-foreground border border-border", mobile: false },
  { label: "Rust + Solana", pos: "right-[10%] bottom-[24%]", tilt: -6, depth: 1, rot: -10, tone: "bg-accent text-accent-foreground", mobile: false },
];

const PATH_D = "M -40 760 C 220 560, 360 860, 600 600 S 920 180, 1100 420 S 1320 760, 1500 300";

const Hero = () => {
  const rootRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let mm: gsap.MatchMedia | undefined;

    const start = () => {
      if (cancelled) return;

      const q = gsap.utils.selector(root);
      const hold = root.querySelector<HTMLElement>("[data-hold]");
      const path = root.querySelector<SVGPathElement>("[data-path]");
      const chip = root.querySelector<SVGGElement>("[data-chip]");
      const lineOne = root.querySelector<HTMLElement>("[data-l1]");
      const lineTwo = root.querySelector<HTMLElement>("[data-l2]");
      const portrait = root.querySelector<HTMLElement>("[data-portrait]");
      const content = root.querySelector<HTMLElement>("[data-content]");
      const hint = root.querySelector<HTMLElement>("[data-hint]");
      if (!hold || !path || !chip || !lineOne || !lineTwo) return;

      const motionPath = (from: number, to: number) => ({
        path,
        align: path,
        alignOrigin: [0.5, 0.5],
        autoRotate: true,
        start: from,
        end: to,
      });

      mm = gsap.matchMedia();
      mm.add(
        {
          reduce: MQ.reduce,
          desktop: `${MQ.motion} and ${MQ.desktop}`,
          mobile: `${MQ.motion} and ${MQ.mobile}`,
        },
        (ctx) => {
          const { reduce, desktop } = ctx.conditions as { reduce: boolean; desktop: boolean };

          if (reduce) {
            gsap.set(hold, { autoAlpha: 1 });
            gsap.set(path, { drawSVG: "0% 100%" });
            gsap.set(chip, { opacity: 1, motionPath: motionPath(1, 1) });
            return;
          }

          const split = new SplitText([lineOne, lineTwo], { type: "chars" });
          const lines = [lineOne, lineTwo];

          const intro = gsap.timeline({
            defaults: { ease: "power4.out" },
            onComplete: () => {
              gsap.set(lines, { overflow: "visible" });
            },
          });
          intro
            .from(portrait, { scale: 0.6, autoAlpha: 0, duration: 1.1, ease: "expo.out" }, 0)
            .from(split.chars, { yPercent: 115, duration: 1, stagger: 0.025 }, 0.15)
            .from(q("[data-fade]"), { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.45)
            .from(q("[data-pop]"), { scale: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.1 }, 0.75)
            .fromTo(path, { drawSVG: "0% 0%" }, { drawSVG: "0% 22%", duration: 1.6, ease: "power2.inOut" }, 0.3);
          gsap.set(hold, { autoAlpha: 1 });

          // Scroll out: the line keeps drawing, the headline splits apart,
          // the portrait recedes and the stickers drift at their own depth.
          const out = gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
          out
            .fromTo(path, { drawSVG: "0% 22%" }, { drawSVG: "0% 100%", immediateRender: false }, 0)
            .to(lineOne, { xPercent: desktop ? -10 : -4 }, 0)
            .to(lineTwo, { xPercent: desktop ? 10 : 4 }, 0)
            .to(portrait, { scale: 0.8, yPercent: -18, rotate: 8 }, 0)
            .to(content, { yPercent: desktop ? -14 : -6, opacity: 0.25 }, 0);

          q("[data-sticker]").forEach((el) => {
            const depth = Number((el as HTMLElement).dataset.depth || 1);
            const rot = Number((el as HTMLElement).dataset.rot || 0);
            out.to(el, { y: -depth * (desktop ? 220 : 90), rotation: `+=${rot}` }, 0);
          });

          if (desktop) {
            gsap.set(chip, { opacity: 0, motionPath: motionPath(0, 0.22) });
            intro.to(chip, { opacity: 1, duration: 0.4 }, 1.6);
            out.fromTo(chip, { motionPath: motionPath(0.22, 0.22) }, { motionPath: motionPath(0.22, 1), immediateRender: false }, 0);
          }

          if (hint) out.to(hint, { opacity: 0, duration: 0.12 }, 0);

          return () => {
            split.revert();
          };
        },
      );
    };

    document.fonts.ready.then(start);

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden"
    >
      <ParticleCanvas />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          data-path
          d={PATH_D}
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity={0.7}
        />
        <g data-chip style={{ opacity: 0 }}>
          <rect x={-14} y={-14} width={28} height={28} rx={6} fill="hsl(var(--accent))" />
          <rect x={-7} y={-7} width={14} height={14} rx={3} fill="hsl(var(--background))" />
          <path
            d="M -14 -6 h -6 M -14 6 h -6 M 14 -6 h 6 M 14 6 h 6"
            stroke="hsl(var(--accent))"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </g>
      </svg>

      {STICKERS.map((s) => (
        <div
          key={s.label}
          data-sticker
          data-depth={s.depth}
          data-rot={s.rot}
          className={`pointer-events-none absolute z-20 ${s.pos} ${s.mobile ? "" : "hidden md:block"}`}
          style={{ transform: `rotate(${s.tilt}deg)` }}
        >
          <span
            data-pop
            className={`inline-block rounded-full px-3 py-1.5 font-exo text-[9px] uppercase tracking-[0.18em] shadow-lg md:px-4 md:py-2 md:text-xs ${s.tone}`}
          >
            {s.label}
          </span>
        </div>
      ))}

      <div
        data-content
        className="hero-stack relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-5 px-6 pb-16 pt-28 text-center md:gap-6 md:pb-20"
      >
        <div data-portrait className="relative">
          <div className="hero-portrait relative flex h-36 w-36 items-center justify-center md:h-44 md:w-44">
            <CircularText
              text="DANIEL ADEOGUN * ZION ROBOTICS * "
              className="absolute inset-0 text-accent/80"
            />
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-accent/40 glow-frame md:h-32 md:w-32">
              <img
                src={zionLogo}
                alt="Portrait of Daniel Adeogun"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute bottom-3 right-3 flex h-4 w-4 items-center justify-center rounded-full bg-background md:bottom-4 md:right-4">
              <span className="status-dot" />
              <span className="sr-only">Available for work</span>
            </span>
          </div>
        </div>

        <p data-fade className="font-exo text-[10px] uppercase tracking-[0.3em] text-accent md:text-xs">
          Mechatronics, Year 3 at FUNAAB
        </p>

        <div data-hold className="hero-hold w-full">
          <h1 className="hero-headline font-display text-[clamp(2.6rem,min(9.5vw,12.5vh),9rem)] font-extrabold uppercase leading-[0.9] text-foreground">
            <span data-l1 className="hl-line">I build</span>
            <span data-l2 className="hl-line">
              things <span className="text-primary">that move.</span>
            </span>
          </h1>
        </div>

        <div data-fade className="h-7 font-exo text-sm text-muted-foreground md:text-lg" aria-live="polite">
          <span>{displayed}</span>
          <span className="type-caret" aria-hidden="true">|</span>
        </div>

        <p
          data-fade
          className="max-w-xl text-pretty font-body text-sm leading-relaxed text-muted-foreground md:text-base [@media(max-height:620px)]:hidden"
        >
          Mechatronics student by day, builder by night. I ship AI tools, web platforms, Solana
          programs and robotics projects out of Nigeria, under the Zion Robotics banner.
        </p>

        <div data-fade className="flex flex-wrap items-center justify-center gap-3">
          <Magnet>
            <Link
              to="/portfolio"
              className="inline-flex rounded-full bg-primary px-6 py-3 font-body text-sm font-semibold text-primary-foreground btn-glow btn-sheen"
            >
              View Projects
            </Link>
          </Magnet>
          <Magnet>
            <Link
              to="/about"
              className="inline-flex rounded-full border border-border bg-card/40 px-6 py-3 font-body text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              About Me
            </Link>
          </Magnet>
          <Magnet>
            <Link
              to="/contact"
              className="inline-flex rounded-full border border-accent/40 px-6 py-3 font-body text-sm font-semibold text-accent btn-ghost-glow btn-sheen"
            >
              Contact
            </Link>
          </Magnet>
        </div>
      </div>

      <div data-hint className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="font-exo text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <span className="scroll-mouse" aria-hidden="true">
          <span />
        </span>
      </div>
    </section>
  );
};

export default Hero;
