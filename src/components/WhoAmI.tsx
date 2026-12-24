import {
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { gsap, ScrollTrigger, SplitText, MQ } from "@/lib/gsap";

const BRANCHES = [
  {
    path: "/portfolio/dev",
    number: "01",
    label: "Development",
    shortLabel: "Dev",
    desc: "Full-stack | AI | SaaS",
    accent: "#3b82f6",
    darkAccent: "#1d4ed8",
  },
  {
    path: "/portfolio/robotics",
    number: "02",
    label: "Robotics",
    shortLabel: "Robotics",
    desc: "Arduino | Embedded | Mechatronics",
    accent: "#f97316",
    darkAccent: "#c2410c",
  },
  {
    path: "/portfolio/personal",
    number: "03",
    label: "Personal",
    shortLabel: "Personal",
    desc: "Music | Student | Nigeria",
    accent: "#16a34a",
    darkAccent: "#15803d",
  },
];

type ContainerStyle = CSSProperties & {
  "--container-accent": string;
  "--container-dark": string;
  "--mouse-x": string;
  "--mouse-y": string;
  "--parallax-y": string;
};

const WhoAmI = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const assemblyRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const section = sectionRef.current;
    const yard = assemblyRef.current;
    if (!section || !yard) return;

    let cancelled = false;
    let mm: gsap.MatchMedia | undefined;

    const start = () => {
      if (cancelled) return;

      const kicker = section.querySelector<HTMLElement>(".identity-kicker");
      const name = section.querySelector<HTMLElement>(".identity-name");
      const intro = section.querySelector<HTMLElement>(".identity-intro");
      const heading = section.querySelector<HTMLElement>(".identity-heading");
      const cables = gsap.utils.toArray<SVGPathElement>("[data-cable]", section);
      const pulses = gsap.utils.toArray<SVGPathElement>("[data-pulse]", section);
      if (!kicker || !name || !intro || !heading) return;

      mm = gsap.matchMedia();
      mm.add(
        {
          reduce: MQ.reduce,
          desktop: `${MQ.motion} and (min-width: 761px) and (min-height: 520px)`,
          mobile: `${MQ.motion} and (max-width: 760px), ${MQ.motion} and (max-height: 519px)`,
        },
        (ctx) => {
          const { reduce, desktop } = ctx.conditions as { reduce: boolean; desktop: boolean };

          // Reduced motion: everything assembled and still.
          if (reduce) {
            gsap.set(section, { "--assembly": 1, "--section-parallax": "0px" });
            gsap.set(cables, { drawSVG: "0% 100%" });
            gsap.set(pulses, { opacity: 0 });
            return;
          }

          // Heading reveal (desktop and mobile)
          const split = new SplitText(name, { type: "lines,chars", mask: "lines" });
          const trigger = { trigger: heading, start: "top 80%", toggleActions: "play none none reverse" };
          gsap.from(split.chars, {
            yPercent: 110,
            duration: 1,
            ease: "power4.out",
            stagger: 0.05,
            scrollTrigger: trigger,
          });
          gsap.from([kicker, intro], {
            y: 20,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: trigger,
          });

          if (desktop) {
            // The section pins so the middle container holds still in the centre while
            // the outer two travel in slowly from the left and right edges and dock beside it.
            gsap.set(section, { "--assembly": 0, "--section-parallax": "0px" });
            gsap.set(cables, { drawSVG: "0% 0%" });

            const dock = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${Math.round(window.innerHeight * 1.8)}`,
                pin: true,
                scrub: 1.4,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
            dock
              .to(section, { "--assembly": 1, duration: 0.75, ease: "power1.inOut" }, 0)
              .to(cables, { drawSVG: "0% 100%", duration: 0.2 }, 0.72)
              .to(pulses, { opacity: 1, duration: 0.05 }, 0.92)
              .to({}, { duration: 0.08 });

            // Power pulses slide along the cables while the yard is on screen.
            gsap.set(pulses, { opacity: 0 });
            const travel = pulses.map((pulse, i) =>
              gsap.fromTo(
                pulse,
                { drawSVG: "0% 7%" },
                { drawSVG: "93% 100%", duration: 2.2, repeat: -1, ease: "none", delay: i * 0.6, paused: true },
              ),
            );
            ScrollTrigger.create({
              trigger: yard,
              start: "top 85%",
              end: "bottom 10%",
              onToggle: (self) => travel.forEach((t) => (self.isActive ? t.play() : t.pause())),
            });
          } else {
            // Touch and short screens: cards stack, and each one slides in from
            // alternating sides as it enters the viewport.
            gsap.set(section, { "--assembly": 1, "--section-parallax": "0px" });
            gsap.set(cables, { drawSVG: "0% 100%" });
            gsap.set(pulses, { opacity: 0 });
            gsap.utils.toArray<HTMLElement>(".container-position", section).forEach((el, i) => {
              gsap.from(el, {
                x: i % 2 === 0 ? -80 : 80,
                rotation: i % 2 === 0 ? -4 : 4,
                autoAlpha: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: { trigger: el, start: "top 88%" },
              });
            });
          }

          return () => {
            split.revert();
          };
        },
      );
    };

    // Wait for fonts so SplitText measures the real letters.
    document.fonts.ready.then(start);

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "touch") return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty("--mouse-x", `${y * -5}deg`);
    card.style.setProperty("--mouse-y", `${x * 7}deg`);
  };

  const resetPointer = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty("--mouse-x", "0deg");
    event.currentTarget.style.setProperty("--mouse-y", "0deg");
  };

  return (
    <section ref={sectionRef} className="identity-section">
      <div className="identity-grid" aria-hidden="true" />

      <div className="identity-content">
        <div className="identity-heading">
          <p className="identity-kicker">Who I am</p>
          <h2 className="identity-name">Daniel</h2>
          <p className="identity-intro">Three disciplines. One builder.</p>
        </div>

        <div ref={assemblyRef} className="container-yard">
          <svg
            className="yard-cables"
            viewBox="0 0 1000 364"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              data-cable
              d="M 500 290 C 500 356, 167 356, 167 290"
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth={2.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              data-cable
              d="M 500 290 C 500 356, 833 356, 833 290"
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth={2.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              data-pulse
              d="M 500 290 C 500 356, 167 356, 167 290"
              fill="none"
              stroke="hsl(var(--foreground))"
              strokeWidth={4}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              data-pulse
              d="M 500 290 C 500 356, 833 356, 833 290"
              fill="none"
              stroke="hsl(var(--foreground))"
              strokeWidth={4}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {BRANCHES.map((branch, index) => (
            <div
              key={branch.path}
              className="container-position"
              data-side={index === 0 ? "left" : index === 2 ? "right" : "middle"}
              style={
                {
                  "--parallax-y": `${index === 1 ? -10 : index * 7}px`,
                } as ContainerStyle
              }
            >
              <button
                type="button"
                className="cargo-container"
                onClick={() => navigate(branch.path)}
                onPointerMove={handlePointerMove}
                onPointerLeave={resetPointer}
                onPointerCancel={resetPointer}
                aria-label={`Explore ${branch.label}`}
                style={
                  {
                    "--container-accent": branch.accent,
                    "--container-dark": branch.darkAccent,
                    "--mouse-x": "0deg",
                    "--mouse-y": "0deg",
                  } as ContainerStyle
                }
              >
                <span className="container-ribs" aria-hidden="true" />

                <span className="container-header">
                  <span className="container-code">ZR / {branch.number}</span>
                  <span className="container-status">ACTIVE</span>
                </span>

                <span className="container-copy">
                  <span className="container-title">{branch.shortLabel}</span>
                  <span className="container-description">{branch.desc}</span>
                </span>

                <span className="container-footer">
                  <span>Explore division</span>
                  <span className="container-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>

                <span className="container-lock left" aria-hidden="true" />
                <span className="container-lock right" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <div className="yard-floor" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
};

export default WhoAmI;
