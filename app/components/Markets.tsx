import Reveal from "./Reveal";
import Spotlight from "./Spotlight";
import { ArrowIcon } from "./Icons";
import { MARKETS, RD } from "../data";

export default function Markets() {
  return (
    <section className="section" id="markets" aria-label="Markets we serve">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Markets</span>
          <h2>
            Four arenas. The same <span className="gradient-text">mission discipline</span>.
          </h2>
          <p>
            From national defense to the classroom, we bring federal-grade rigor and commercial
            velocity to every program we run.
          </p>
        </Reveal>

        <div className="markets-grid">
          {MARKETS.map((m, i) => (
            <Reveal key={m.name} delay={(i % 2) * 100}>
              <Spotlight className="market" href={m.href} ariaLabel={`${m.name} markets`}>
                <span className="market-num">M.0{i + 1}</span>
                <h3>{m.name}</h3>
                <span className="tag">{m.tag}</span>
                <p>{m.blurb}</p>
                <div className="market-domains">
                  {m.domains.map((d) => (
                    <span className="chip" key={d}>
                      {d}
                    </span>
                  ))}
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div style={{ marginTop: 40 }}>
            <a
              className="text-link"
              href={`${RD}/what-we-do`}
              target="_blank"
              rel="noopener noreferrer"
            >
              See the full market map <ArrowIcon />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
