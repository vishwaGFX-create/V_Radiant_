"use client";

import { useCallback } from "react";

type Props = {
  href?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

// Wraps a card so its ::before glow follows the pointer (sets --mx / --my).
export default function Spotlight({ href, className = "", children, ariaLabel }: Props) {
  const onMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, []);

  if (href) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={onMove}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }
  return (
    <div className={className} onMouseMove={onMove}>
      {children}
    </div>
  );
}
