// Lightweight inline icon set — line style to match the holographic HUD aesthetic.
type IconProps = { className?: string };

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ServiceIcons: Record<string, (p: IconProps) => React.ReactElement> = {
  strategy: (p) => (
    <svg {...base} {...p} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21" />
    </svg>
  ),
  product: (p) => (
    <svg {...base} {...p} aria-hidden>
      <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
      <path d="M3 8.5v7L12 20l9-4.5v-7" />
      <path d="M12 13v7" />
    </svg>
  ),
  cloud: (p) => (
    <svg {...base} {...p} aria-hidden>
      <path d="M7 18a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.2A4 4 0 0 1 17 18Z" />
      <path d="M12 11v4M10 13h4" />
    </svg>
  ),
  ai: (p) => (
    <svg {...base} {...p} aria-hidden>
      <rect x="6" y="6" width="12" height="12" rx="2.5" />
      <path d="M9.5 9.5h5v5h-5z" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </svg>
  ),
  org: (p) => (
    <svg {...base} {...p} aria-hidden>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5.5" cy="18.5" r="2.2" />
      <circle cx="18.5" cy="18.5" r="2.2" />
      <path d="M12 7.2v4.3M12 11.5 6.4 16.6M12 11.5l5.6 5.1" />
    </svg>
  ),
  workforce: (p) => (
    <svg {...base} {...p} aria-hidden>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 6.2a3 3 0 0 1 0 5.6M17 19a5.5 5.5 0 0 0-2.4-4.5" />
    </svg>
  ),
};

export const ArrowIcon = (p: IconProps) => (
  <svg {...base} {...p} className={`arrow ${p.className ?? ""}`} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const SocialIcons: Record<string, (p: IconProps) => React.ReactElement> = {
  linkedin: (p) => (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" {...p} aria-hidden>
      <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8.3h4.9V24H.5V8.3Zm7.7 0h4.7v2.15h.07c.65-1.16 2.25-2.38 4.63-2.38 4.95 0 5.87 3.16 5.87 7.27V24h-4.9v-6.95c0-1.66-.03-3.79-2.31-3.79-2.32 0-2.67 1.8-2.67 3.67V24H8.2V8.3Z" />
    </svg>
  ),
  youtube: (p) => (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" {...p} aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3 3 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.25 3.6L9.6 15.6Z" />
    </svg>
  ),
};
