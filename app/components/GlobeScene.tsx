"use client";

import { useEffect, useRef } from "react";
import { OVERLAYS, HERO, CTA, NAV_LINKS } from "../data";
import { ArrowIcon } from "./Icons";
import { TOTAL, frameImages, nearestLoaded, loadAllFrames } from "../lib/frames";

export default function GlobeScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRefs = useRef<Array<HTMLDivElement | null>>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const hudFrame = useRef<HTMLSpanElement>(null);
  const lastIndex = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      drawIndex(lastIndex.current < 0 ? 0 : lastIndex.current, true);
    };

    const drawImageCover = (img: HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const ir = img.width / img.height;
      const cr = cw / ch;
      let dw = cw;
      let dh = ch;
      if (ir > cr) {
        dh = ch;
        dw = ch * ir;
      } else {
        dw = cw;
        dh = cw / ir;
      }
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.fillStyle = "#060812";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const drawIndex = (index: number, force = false) => {
      if (!force && index === lastIndex.current) return;
      lastIndex.current = index;
      const img = frameImages[index] ?? nearestLoaded(index);
      if (img) drawImageCover(img);
      if (hudFrame.current) {
        hudFrame.current.textContent = `${String(index + 1).padStart(3, "0")} / ${TOTAL}`;
      }
    };

    const updateOverlays = (p: number) => {
      const FADE = 0.22;
      OVERLAYS.forEach((o, i) => {
        const el = overlayRefs.current[i];
        if (!el) return;
        const span = o.end - o.start;
        const local = (p - o.start) / span;
        let opacity = 0;
        let ty = 30;
        if (local >= 0 && local <= 1) {
          if (local < FADE) {
            const t = local / FADE;
            opacity = t;
            ty = 30 * (1 - t);
          } else if (local > 1 - FADE) {
            const t = (1 - local) / FADE;
            opacity = t;
            ty = -18 * (1 - t);
          } else {
            opacity = 1;
            ty = 0;
          }
        }
        el.style.opacity = String(opacity);
        el.style.transform = `translateY(calc(-46% + ${ty}px))`;
      });
    };

    const compute = () => {
      raf = 0;
      const scene = sceneRef.current;
      if (!scene) return;
      const rect = scene.getBoundingClientRect();
      const scrollable = scene.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      const index = Math.min(TOTAL - 1, Math.max(0, Math.round(p * (TOTAL - 1))));
      drawIndex(index);
      updateOverlays(p);

      // Hero fades out as the journey begins; the scroll cue fades with it.
      if (heroRef.current) {
        const hp = Math.min(1, p / HERO.fadeOut);
        heroRef.current.style.opacity = String(1 - hp);
        heroRef.current.style.transform = `translateY(calc(-50% - ${hp * 30}px))`;
        heroRef.current.style.pointerEvents = hp > 0.5 ? "none" : "auto";
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = String(Math.max(0, 1 - p / 0.06));
      }
    };

    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    resize();
    compute();
    // Redraw as frames stream in (when this is the first subscriber) and force a
    // final draw once every frame is decoded so the scene is never left blank.
    loadAllFrames(() => drawIndex(lastIndex.current < 0 ? 0 : lastIndex.current, true)).then(
      () => compute()
    );

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sceneRef} className="globe-scene" aria-label="Radiant intelligence globe">
      <div className="globe-sticky">
        <canvas ref={canvasRef} className="globe-canvas" aria-hidden />
        <div className="globe-scrim" aria-hidden />

        <div className="globe-hud" aria-hidden>
          <div className="hud-corner tl">Radiant // Command Center</div>
          <div className="hud-corner tr">
            Lat 38.90°N
            <br />
            Lon 77.04°W
          </div>
          <div className="hud-corner bl">Live telemetry · secure</div>
          <div className="hud-corner br">
            Frame <span ref={hudFrame}>001 / {TOTAL}</span>
          </div>
        </div>

        <div className="globe-hero" ref={heroRef}>
          <span className="eyebrow">{HERO.eyebrow}</span>
          <h1>
            <span className="line">{HERO.title[0]}</span>
            <span className="line gradient-text">{HERO.title[1]}</span>
          </h1>
          <p>{HERO.body}</p>
          <div className="hero-actions">
            <a
              className="btn"
              href={CTA.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="cta"
            >
              {CTA.label}
              <ArrowIcon />
            </a>
            <a
              className="btn btn-ghost"
              href={NAV_LINKS[0].href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="cta"
            >
              What we do
            </a>
          </div>
        </div>

        {OVERLAYS.map((o, i) => (
          <div
            key={o.index}
            className="overlay"
            ref={(el) => {
              overlayRefs.current[i] = el;
            }}
          >
            <div className="overlay-index">[ {o.index} ]</div>
            <div className="eyebrow">{o.eyebrow}</div>
            <h2>{o.title}</h2>
            <p>{o.body}</p>
          </div>
        ))}

        <div className="scroll-cue" aria-hidden ref={cueRef}>
          <span>Scroll</span>
          <span className="track" />
        </div>
      </div>
    </section>
  );
}
