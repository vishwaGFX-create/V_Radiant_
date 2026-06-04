import RadiantLogo from "./RadiantLogo";
import { SocialIcons } from "./Icons";
import { FOOTER_LINKS, SOCIAL, MISSION } from "../data";

export default function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <RadiantLogo />
            <p>{MISSION}</p>
            <div className="footer-social">
              {SOCIAL.map((s) => {
                const Icon = SocialIcons[s.icon];
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {FOOTER_LINKS.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Radiant Digital. All rights reserved.</span>
          <span>Real-time intelligence · Mission-grade delivery</span>
        </div>
      </div>
    </footer>
  );
}
