import { Reveal } from '../components/Reveal';
import { CLOSING_DATA } from '../data/site';

export function Contact() {
  const visibleLinks = CLOSING_DATA.links.filter(
    (item) => Boolean(item.href) || item.showWhenEmpty
  );

  return (
    <section id="contact" className="section section-rule closing-section">
      <div className="container closing-inner">
        <Reveal>
          <h2 className="closing-heading">
            <span>{CLOSING_DATA.headingLines[0]}</span>
            <span className="closing-heading-italic">
              {CLOSING_DATA.headingLines[1]}
            </span>
          </h2>
          <p className="body-copy closing-supporting">
            {CLOSING_DATA.supportingText}
          </p>
        </Reveal>

        <Reveal delay={90}>
          <ul className="closing-links-row" aria-label="Contact links">
            {visibleLinks.map((item) => {
              const hasHref = Boolean(item.href);

              return (
                <li key={item.id} className="closing-link-item">
                  <span className="closing-link-label">{item.label}</span>
                  {hasHref ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="closing-link"
                    >
                      <span className="closing-link-text">{item.display}</span>
                      <span className="closing-link-arrow" aria-hidden="true">
                        {item.arrow}
                      </span>
                    </a>
                  ) : (
                    <a
                      aria-disabled="true"
                      className="closing-link is-pending"
                      title="Place your resume PDF at public/resume.pdf and set href in src/data/site.js"
                    >
                      <span className="closing-link-text">{item.display}</span>
                      <span className="closing-link-arrow" aria-hidden="true">
                        {item.arrow}
                      </span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
