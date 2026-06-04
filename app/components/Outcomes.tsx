import Reveal from "./Reveal";
import { OUTCOMES } from "../data";

export default function Outcomes() {
  return (
    <section className="section" id="outcomes" aria-label="Outcomes">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Outcomes</span>
          <h2>
            Proof, measured in <span className="gradient-text">mission impact</span>.
          </h2>
          <p>
            A sample of what changes when strategy, data, and AI operate as one command center.
          </p>
        </Reveal>

        <div className="outcomes-grid">
          {OUTCOMES.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 90}>
              <article className="outcome">
                <span className="sector">{o.sector}</span>
                <div className="outcome-metric">
                  <b className="gradient-text">{o.metric}</b>
                  <span>{o.metricLabel}</span>
                </div>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
