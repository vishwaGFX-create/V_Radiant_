import Reveal from "./Reveal";
import Spotlight from "./Spotlight";
import { ArrowIcon } from "./Icons";
import { ACCELERATORS } from "../data";

export default function Accelerators() {
  return (
    <section className="section" id="accelerators" aria-label="Accelerators">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Accelerators</span>
          <h2>
            Pre-built foundations that <span className="gradient-text">compress time-to-value</span>.
          </h2>
          <p>
            Battle-tested reference architectures and tooling that take programs from kickoff to
            production in weeks, not quarters.
          </p>
        </Reveal>

        <div className="accel-grid">
          {ACCELERATORS.map((a, i) => (
            <Reveal key={a.name} delay={(i % 3) * 90}>
              <Spotlight className="card" href={a.href} ariaLabel={`${a.name} — learn more`}>
                <div className="card-top">
                  <span className="card-num">{a.tag}</span>
                  <span className="card-num">A.0{i + 1}</span>
                </div>
                <h3>{a.name}</h3>
                <p>{a.blurb}</p>
                <span className="text-link">
                  View accelerator <ArrowIcon />
                </span>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
