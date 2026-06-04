"use client";

import { useEffect, useRef, useState } from "react";
import { IMPACTS } from "../data";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) {
          setDisplay(value);
          return;
        }
        const DURATION = 1600;
        let start = 0;
        const step = (t: number) => {
          if (!start) start = t;
          const p = Math.min(1, (t - start) / DURATION);
          // easeOutExpo
          const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          setDisplay(Math.round(eased * value));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <div ref={ref} className="impact-value">
      {display}
      <span className="gradient-text">{suffix}</span>
    </div>
  );
}

export default function ImpactNumbers() {
  return (
    <section className="section impact" aria-label="Impact by the numbers">
      <div className="container impact-grid">
        {IMPACTS.map((it) => (
          <div className="impact-item" key={it.label}>
            <CountUp value={it.value} suffix={it.suffix} />
            <p className="impact-label">{it.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
