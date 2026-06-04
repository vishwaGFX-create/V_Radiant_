"use client";

import { useEffect, useState } from "react";
import RadiantLogo from "./RadiantLogo";
import { ArrowIcon } from "./Icons";
import { NAV_LINKS, CTA } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`navbar${scrolled ? " is-scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a className="nav-logo" href="#top" aria-label="Radiant Digital home">
          <RadiantLogo />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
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
          <button
            className={`nav-toggle${open ? " open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu${open ? " open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a
          className="btn"
          href={CTA.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="cta"
          onClick={() => setOpen(false)}
        >
          {CTA.label}
          <ArrowIcon />
        </a>
      </div>
    </header>
  );
}
