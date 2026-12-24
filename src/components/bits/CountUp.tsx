import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface CountUpProps {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

// React Bits "CountUp": counts from 0 when it scrolls into view.
const CountUp = ({ to, prefix = "", suffix = "", duration = 1.8, className = "" }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.textContent = `${prefix}${to}${suffix}`;
      return;
    }

    const counter = { value: 0 };
    el.textContent = `${prefix}0${suffix}`;
    const tween = gsap.to(counter, {
      value: to,
      duration,
      ease: "power3.out",
      paused: true,
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(counter.value)}${suffix}`;
      },
    });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => tween.play(),
    });

    return () => {
      st.kill();
      tween.kill();
    };
  }, [to, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {to}
      {suffix}
    </span>
  );
};

export default CountUp;
