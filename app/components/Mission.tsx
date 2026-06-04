import Reveal from "./Reveal";
import { MISSION } from "../data";

export default function Mission() {
  return (
    <section className="section mission" aria-label="Our mission">
      <div className="container">
        <Reveal>
          <span className="quote-mark" aria-hidden>
            “
          </span>
          <blockquote>{MISSION}</blockquote>
          <cite>Radiant Digital — our operating belief</cite>
        </Reveal>
      </div>
    </section>
  );
}
