import { useEffect, useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { HERO_DATA } from '../data/site';

export function Hero() {
  const { portrait, keywords = [] } = HERO_DATA;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (keywords.length === 0) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % keywords.length);
    }, 2800);

    const onMotionChange = (event) => {
      if (event.matches) {
        window.clearInterval(timer);
      }
    };
    reducedMotionQuery.addEventListener?.('change', onMotionChange);

    return () => {
      window.clearInterval(timer);
      reducedMotionQuery.removeEventListener?.('change', onMotionChange);
    };
  }, [keywords.length]);

  return (
    <section id="top" className="hero-section">
      <div className="hero-cream-band" aria-hidden="true" />

      <div className="container hero-shell">
        <span className="hero-vertical-tag" aria-hidden="true">
          {HERO_DATA.verticalTag}
        </span>

        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-cover-index">
              <span className="hero-cover-issue">{HERO_DATA.coverIssue}</span>
              <span className="hero-cover-rule" aria-hidden="true" />
              <span className="hero-cover-active-word" aria-live="off">
                {keywords[activeIndex]}
              </span>
            </div>

            <div className="hero-identity-lockup">
              <p className="hero-nameplate">{HERO_DATA.name}</p>
              <p className="hero-identity-line">{HERO_DATA.identityLine}</p>
            </div>

            <h1 className="heading-display hero-display-stack">
              {HERO_DATA.stackedLines.map((line, index) => (
                <span
                  key={line.text}
                  className={`hero-stack-line hero-stack-line--${line.style}`}
                  style={{ '--line-delay': `${90 + index * 90}ms` }}
                >
                  {line.text}
                </span>
              ))}
            </h1>

            <div className="hero-statement-block">
              <span className="hero-statement-rule" aria-hidden="true" />
              <p className="hero-quote-statement">{HERO_DATA.statement}</p>
            </div>

            <div className="hero-footer-row">
              <a href="#introduction" className="hero-scroll editorial-link">
                <span>{HERO_DATA.scrollLabel}</span>
                <span className="hero-scroll-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>

              <ul className="hero-keyword-strip" aria-label="Editorial focus areas">
                {keywords.map((word, idx) => (
                  <li
                    key={word}
                    className={`hero-keyword-item ${
                      idx === activeIndex ? 'is-active' : ''
                    }`}
                  >
                    <span>{word}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hero-portrait-col">
            <div className="hero-portrait-stage">
              <div className="hero-portrait-meta-rail">
                <span>{portrait.year}</span>
                <span className="hero-meta-connector" aria-hidden="true" />
                <span>{portrait.focus}</span>
                <span className="hero-meta-connector" aria-hidden="true" />
                <span>{portrait.location}</span>
              </div>

              <div className="hero-portrait-frame">
                <EditorialImage
                  src={portrait.src}
                  alt={portrait.alt}
                  aspectRatio={portrait.aspectRatio}
                  objectPosition={portrait.objectPosition}
                  fit={portrait.fit || 'cover'}
                  orientation={portrait.orientation}
                  isCutout={portrait.isCutout}
                  placeholderLabel={portrait.placeholderLabel}
                  frameMeta={portrait.frameMeta}
                  tone="warm"
                  priority
                />
              </div>

              <span className="handwritten-note hero-hand-note">
                {portrait.handNote}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
