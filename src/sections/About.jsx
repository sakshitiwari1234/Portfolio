import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { ABOUT_DATA } from '../data/site';

export function About() {
  const { photo } = ABOUT_DATA;
  const hasPhoto = Boolean(photo?.src);

  return (
    <section id="about" className="section section-rule about-section">
      <div className="container">
        <Reveal className="about-header">
          <SectionLabel number={ABOUT_DATA.sectionNumber} label="ABOUT" />
          <h2 className="heading-section about-heading">{ABOUT_DATA.heading}</h2>
        </Reveal>

        <div className="about-editorial-grid">
          <Reveal className="about-aside-col">
            <p className="about-lead-line">{ABOUT_DATA.leadLine}</p>

            <ul className="about-keywords" aria-label="Personal themes">
              {ABOUT_DATA.keywords.map((word, idx) => (
                <li key={word} className="about-keyword-item">
                  <span>{word}</span>
                  {idx < ABOUT_DATA.keywords.length - 1 && (
                    <span className="about-keyword-dot" aria-hidden="true">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {hasPhoto && (
              <figure className="about-photo-figure">
                {photo.handAnnotation && (
                  <span className="handwritten-note about-hand-annotation">
                    {photo.handAnnotation}
                  </span>
                )}
                <EditorialImage
                  src={photo.src}
                  alt={photo.alt}
                  aspectRatio={photo.aspectRatio}
                  frameMeta={photo.frameMeta}
                  tone="warm"
                />
              </figure>
            )}
          </Reveal>

          <Reveal delay={90} className="about-copy-col">
            <div className="about-paragraphs">
              {ABOUT_DATA.paragraphs.map((text, index) => (
                <p key={index} className="body-copy about-paragraph">
                  {text}
                </p>
              ))}
            </div>

            <figure className="about-statement-wrap">
              <blockquote className="about-statement">
                {ABOUT_DATA.statement}
              </blockquote>
              <svg
                viewBox="0 0 220 14"
                className="about-statement-stroke"
                aria-hidden="true"
              >
                <path
                  d="M 2 9 Q 60 3, 118 8 T 218 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
