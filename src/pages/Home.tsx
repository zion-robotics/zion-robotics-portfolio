import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Hero from "../components/Hero";
import TechMarquee from "../components/TechMarquee";
import ShortVersion from "../components/ShortVersion";
import WhoAmI from "../components/WhoAmI";
import Certificates from "../components/Certificates";
import OpenToWork from "../components/OpenToWork";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { projects } from "../data/projectsData";

interface Project {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  liveUrl: string;
  status: string;
  featured: boolean;
}

const Home = () => {
  useScrollReveal();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "right" ? 380 : -380, behavior: "smooth" });
  };

  const featured = projects.filter((p: Project) => p.featured);

  return (
    <div className="page-enter">
      <Hero />
      <TechMarquee />
      <ShortVersion />
      <WhoAmI />

      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 aurora-bg opacity-30" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="reveal-blur mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-exo text-xs uppercase tracking-[0.3em] text-accent">{"What I've built"}</p>
              <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
                Featured <span className="shimmer-text">Work</span>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll projects left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll projects right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4"
            style={{ scrollbarWidth: "none" }}
          >
            {featured.map((p: Project, i: number) => (
              <article
                key={p.id}
                className={`reveal-blur reveal-delay-${i % 5} glass-card tilt-card flex w-[300px] flex-shrink-0 snap-start flex-col rounded-2xl p-6 md:w-[380px]`}
              >
                <div className="mb-4 flex items-center justify-end">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-body text-[10px] uppercase tracking-widest ${
                      p.status === "live"
                        ? "border-green-400/30 bg-green-400/5 text-green-400"
                        : "border-accent/30 text-accent/70"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <h3 className="mb-2 font-display text-xl font-bold text-foreground">{p.title}</h3>
                <p className="mb-4 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{p.shortDescription}</p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {p.tags.slice(0, 4).map((t: string) => (
                    <span key={t} className="rounded-full border border-accent/10 bg-accent/5 px-2 py-0.5 font-body text-xs text-accent/80">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-body text-sm text-accent transition-colors hover:text-foreground"
                >
                  View project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/portfolio"
              className="link-underline inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              See all projects
            </Link>
          </div>
        </div>
      </section>

      <Certificates eyebrow="Recent recognition" />
      <OpenToWork />
    </div>
  );
};

export default Home;
