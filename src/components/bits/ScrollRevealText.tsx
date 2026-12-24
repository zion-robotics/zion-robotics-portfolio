import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface ScrollRevealTextProps {
  text: string;
  highlight?: string[];
  className?: string;
}

// React Bits "ScrollReveal": each word brightens and unblurs as you scroll through it.
const ScrollRevealText = ({ text, highlight = [], className = "" }: ScrollRevealTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = el.querySelectorAll<HTMLElement>("[data-word]");
      gsap.fromTo(
        items,
        { opacity: 0.14, filter: "blur(4px)", y: 6 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 48%", scrub: 0.8 },
        },
      );
    });
    return () => mm.revert();
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const clean = word.replace(/[.,]/g, "");
        const isHighlight = highlight.includes(clean);
        return (
          <span key={i}>
            <span data-word className={`inline-block ${isHighlight ? "text-accent" : ""}`}>
              {word}
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
};

export default ScrollRevealText;
