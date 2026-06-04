"use client";

import { useEffect, useState } from "react";
import RadiantLogo from "./RadiantLogo";
import { loadAllFrames } from "../lib/frames";

export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const MIN_MS = 1400; // let the brand moment breathe
    let raf = 0;
    let target = 0;
    let shown = 0;

    // Smoothly chase the real load percentage.
    const tick = () => {
      shown += (target - shown) * 0.12;
      setPct(Math.min(100, Math.round(shown)));
      if (shown < 99.5 || !target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    loadAllFrames((p) => {
      target = p * 100;
    }).then(() => {
      target = 100;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      window.setTimeout(() => {
        setPct(100);
        cancelAnimationFrame(raf);
        setDone(true);
      }, wait + 250);
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`preloader${done ? " is-done" : ""}`} aria-hidden={done}>
      <div className="preloader-inner">
        <div className="preloader-logo">
          <RadiantLogo />
        </div>
        <div className="preloader-label">
          <span>INITIALIZING…</span>
          <span>{String(pct).padStart(3, "0")}%</span>
        </div>
        <div className="preloader-bar">
          <span style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
