import Reveal from "./Reveal";
import { ArrowIcon } from "./Icons";
import { CTA, NAV_LINKS } from "../data";

export default function CTASection() {
  return (
    <section className="section cta" aria-label="Get started">
      <div className="container">
        <Reveal>
          <div className="cta-panel">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Start the journey
            </span>
            <h2>
              Let&rsquo;s build your <span className="gradient-text">command center</span>.
            </h2>
            <p>
              Bring us your hardest mission. We&rsquo;ll bring the strategy, engineering, and AI to
              turn it into real-time advantage.
            </p>
            <div className="cta-actions">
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
                Explore what we do
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
