// Single source of truth for copy + real radiant.digital links.
// Every external href resolves to a live page on https://www.radiant.digital

export const RD = "https://www.radiant.digital/index.php";

export const NAV_LINKS = [
  { label: "What We Do", href: `${RD}/what-we-do` },
  { label: "Who We Are", href: `${RD}/who-we-are` },
  { label: "Insights", href: `${RD}/insights` },
  { label: "Careers", href: `${RD}/careers` },
];

export const CTA = {
  label: "Start a conversation",
  href: `${RD}/contact-us`,
};

export const MISSION =
  "Transformation is the journey. Digital enablement is the map. AI is the force multiplier.";

export const HERO = {
  eyebrow: "Real-time intelligence",
  title: ["A command center", "for the modern enterprise."],
  body: "Radiant Digital fuses strategy, engineering, and AI into one operating system for transformation — so decisions move at the speed of the mission.",
  // Hero is visible at the top and fades out by this scroll fraction of the scene.
  fadeOut: 0.08,
};

// 4 scroll-driven text overlays — exact scroll percentages within the globe scene.
// Each overlay fades in at `start`, holds, and fades out by `end` (fractions 0..1).
export const OVERLAYS = [
  {
    index: "01",
    eyebrow: "Signal, not noise",
    title: "Every data point, in orbit and in context.",
    body: "We instrument the enterprise end to end, turning fragmented systems into a living map of what is happening — and what to do next.",
    start: 0.12, // 12%
    end: 0.3, // 30%
  },
  {
    index: "02",
    eyebrow: "AI as force multiplier",
    title: "Models that act with mission-grade trust.",
    body: "From analytics to autonomous workflows, we deploy AI that is governed, explainable, and accountable to the people it serves.",
    start: 0.36, // 36%
    end: 0.54, // 54%
  },
  {
    index: "03",
    eyebrow: "Built for the mission",
    title: "Federal rigor. Enterprise velocity.",
    body: "Two decades of delivery across the most demanding missions on earth — engineered for security, scaled for speed.",
    start: 0.6, // 60%
    end: 0.78, // 78%
  },
  {
    index: "04",
    eyebrow: "Outcomes at scale",
    title: "From orbit to the front line of your operation.",
    body: "We close the loop between insight and action, so every signal becomes a decision and every decision a measurable result.",
    start: 0.84, // 84%
    end: 0.99, // 99%
  },
];

export const IMPACTS = [
  { value: 20, suffix: "+", label: "Years delivering mission outcomes" },
  { value: 500, suffix: "+", label: "Specialists across strategy, data & AI" },
  { value: 40, suffix: "+", label: "Federal & enterprise programs in flight" },
  { value: 98, suffix: "%", label: "Client retention across the portfolio" },
];

export type Service = {
  title: string;
  blurb: string;
  href: string;
  glyph: string; // key into Icons
};

export const SERVICES: Service[] = [
  {
    title: "Digital Strategy & Experience",
    blurb:
      "Human-centered strategy, research, and design that turns ambition into a roadmap people actually feel.",
    href: `${RD}/service/digital-strategy-and-experience`,
    glyph: "strategy",
  },
  {
    title: "Product Development & Integration",
    blurb:
      "Full-stack engineering and systems integration that ships resilient, secure software at enterprise scale.",
    href: `${RD}/service/product-development-and-integration`,
    glyph: "product",
  },
  {
    title: "Cloud Transformation",
    blurb:
      "Modernize, migrate, and operate in the cloud with the governance and elasticity the mission demands.",
    href: `${RD}/service/cloud-transformation`,
    glyph: "cloud",
  },
  {
    title: "Analytics, Data Science & AI",
    blurb:
      "From data foundations to production AI — governed models that turn signal into decisive action.",
    href: `${RD}/service/analytics-data-science-and-ai`,
    glyph: "ai",
  },
  {
    title: "Organizational Transformation",
    blurb:
      "Change management, operating models, and adoption programs that make transformation stick.",
    href: `${RD}/service/organizational-transformation`,
    glyph: "org",
  },
  {
    title: "Skilled Workforce Solutions",
    blurb:
      "On-demand specialists and managed teams that scale your delivery without diluting the bar.",
    href: `${RD}/service/skilled-workforce-solutions`,
    glyph: "workforce",
  },
];

export type Market = {
  name: string;
  tag: string;
  blurb: string;
  href: string;
  domains: string[];
};

export const MARKETS: Market[] = [
  {
    name: "Federal",
    tag: "Mission systems",
    blurb:
      "Mission-critical digital, data, and AI for the agencies that protect and serve the nation.",
    href: `${RD}/market/dod`,
    domains: ["DOD", "HHS", "DHS", "Treasury", "Commerce", "Interior"],
  },
  {
    name: "State & Local",
    tag: "Citizen services",
    blurb:
      "Modern services and data platforms that move at the pace of the communities they serve.",
    href: `${RD}/market/transportation`,
    domains: ["Commerce", "Transportation", "Children & Families"],
  },
  {
    name: "Commercial",
    tag: "Industry advantage",
    blurb:
      "Digital products and AI that compound competitive advantage across regulated industries.",
    href: `${RD}/market/information-communication-technology`,
    domains: ["ICT", "Financial", "Health", "Oil & Gas", "Entertainment"],
  },
  {
    name: "Education",
    tag: "Learning at scale",
    blurb:
      "Platforms and analytics that help institutions teach, operate, and grow with confidence.",
    href: `${RD}/market/school-systems`,
    domains: ["School Systems", "Universities"],
  },
];

export type Outcome = {
  metric: string;
  metricLabel: string;
  title: string;
  body: string;
  sector: string;
};

export const OUTCOMES: Outcome[] = [
  {
    metric: "11×",
    metricLabel: "faster decisions",
    sector: "Federal",
    title: "A real-time intelligence layer for a national agency",
    body: "We unified siloed mission systems into a single operating picture — collapsing reporting cycles from weeks to near real time.",
  },
  {
    metric: "$48M",
    metricLabel: "run-rate saved",
    sector: "Commercial",
    title: "Cloud modernization for a global financial leader",
    body: "Re-platformed core services to a governed cloud foundation, cutting infrastructure spend while lifting reliability past four nines.",
  },
  {
    metric: "3.2M",
    metricLabel: "citizens served",
    sector: "State & Local",
    title: "AI-assisted services for a statewide agency",
    body: "Deployed governed AI workflows that triage and resolve citizen requests, reclaiming thousands of caseworker hours each month.",
  },
];

export type Accelerator = {
  name: string;
  blurb: string;
  href: string;
  tag: string;
};

export const ACCELERATORS: Accelerator[] = [
  {
    name: "CX Accelerator",
    tag: "Experience",
    blurb:
      "A pre-built foundation for launching connected, measurable customer experiences in weeks, not quarters.",
    href: `${RD}/solution/cx-accelerator`,
  },
  {
    name: "Product Accelerator",
    tag: "Engineering",
    blurb:
      "Reference architectures and delivery scaffolding that take products from concept to production fast.",
    href: `${RD}/solution/product-accelerator`,
  },
  {
    name: "Sales Accelerator",
    tag: "Revenue",
    blurb:
      "Data and AI tooling that sharpens pipeline intelligence and compresses the path to revenue.",
    href: `${RD}/solution/sales-accelerator`,
  },
];

export const SOCIAL = [
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/company/radiant-digital-systems",
    icon: "linkedin",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UClkps2MFEeqsngFlFj3egzw",
    icon: "youtube",
  },
];

export const FOOTER_LINKS = [
  { label: "What We Do", href: `${RD}/what-we-do` },
  { label: "Who We Are", href: `${RD}/who-we-are` },
  { label: "Insights", href: `${RD}/insights` },
  { label: "Events", href: `${RD}/event` },
  { label: "Careers", href: `${RD}/careers` },
  { label: "Contact", href: `${RD}/contact-us` },
];

// Total number of extracted globe frames in /public/frames (frame-001 … frame-240).
export const FRAME_COUNT = 240;
