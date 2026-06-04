import Reveal from "./Reveal";
import Spotlight from "./Spotlight";
import { ServiceIcons, ArrowIcon } from "./Icons";
import { SERVICES } from "../data";

export default function Services() {
  return (
    <section className="section" id="services" aria-label="What we do">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">What we do</span>
          <h2>
            Six disciplines, one <span className="gradient-text">operating system</span> for
            transformation.
          </h2>
          <p>
            Strategy, engineering, cloud, and AI working as a single team — so capability compounds
            instead of fragmenting across vendors.
          </p>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((s, i) => {
            const Glyph = ServiceIcons[s.glyph];
            return (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <Spotlight className="card" href={s.href} ariaLabel={`${s.title} — learn more`}>
                  <div className="card-top">
                    <span className="card-icon">
                      <Glyph />
                    </span>
                    <span className="card-num">0{i + 1}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.blurb}</p>
                  <span className="text-link">
                    Explore <ArrowIcon />
                  </span>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
