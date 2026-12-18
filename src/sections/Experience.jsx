import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import {
  ART_EXPERIENCE,
  EXPERIENCE_META,
  GEMA_EXPERIENCE,
} from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="section section-rule experience-section">
      <div className="container">
        <Reveal className="exp-header">
          <div className="exp-header-left">
            <span className="work-ghost-number" aria-hidden="true">
              {EXPERIENCE_META.sectionNumber}
            </span>
            <div className="exp-header-copy">
              <SectionLabel
                number={EXPERIENCE_META.sectionNumber}
                label="EXPERIENCE"
              />
              <h2 className="heading-section exp-heading">
                {EXPERIENCE_META.heading}
              </h2>
            </div>
          </div>

          <p className="editorial-quote exp-supporting-line">
            “{EXPERIENCE_META.supportingLine}”
          </p>
        </Reveal>

        <div className="exp-asymmetric-grid">
          {/* 01 — Primary Experience: ART */}
          <Reveal as="article" className="exp-primary-block">
            <div className="exp-block-top">
              <span className="exp-block-num">{ART_EXPERIENCE.index}</span>
              <span className="exp-block-rule" aria-hidden="true" />
              <span className="exp-block-tag">PRIMARY · APPLIED AI</span>
            </div>

            <div className="exp-art-masthead">
              <div className="exp-art-titles">
                <h3 className="exp-art-org">{ART_EXPERIENCE.shortName}</h3>
                <p className="exp-art-org-full">{ART_EXPERIENCE.organization}</p>
                <p className="exp-art-role">{ART_EXPERIENCE.role}</p>
                <p className="exp-art-inline-prog">
                  {ART_EXPERIENCE.progressionInline}
                </p>
              </div>

              <div
                className="exp-art-prog-indicator"
                aria-label="Role progression from Data Science Intern to AI Engineer"
              >
                <span className="exp-prog-from">
                  {ART_EXPERIENCE.progressionSteps[0]}
                </span>
                <span className="exp-prog-arrow-vert" aria-hidden="true">
                  ↓
                </span>
                <span className="exp-prog-to">
                  {ART_EXPERIENCE.progressionSteps[1]}
                </span>
              </div>
            </div>

            <div className="exp-art-prose">
              <p className="body-copy">{ART_EXPERIENCE.context}</p>
              <p className="exp-art-lead-desc">{ART_EXPERIENCE.description}</p>
              <p className="body-copy exp-art-support">
                {ART_EXPERIENCE.supportingDescription}
              </p>
            </div>

            <div className="exp-tags-section">
              <span className="eyebrow-meta exp-tags-label">AREAS OF WORK</span>
              <ul className="exp-tag-list" aria-label="Areas of work at ART">
                {ART_EXPERIENCE.areas.map((area) => (
                  <li key={area} className="exp-tag-item">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Subtle editorial progression divider */}
          <div className="exp-bridge-connector" aria-hidden="true">
            <span className="exp-bridge-arrow">↓</span>
            <span className="exp-bridge-text">EARLIER FOUNDATION</span>
          </div>

          {/* 02 — Secondary Experience: Gema Technologies */}
          <Reveal as="article" delay={90} className="exp-secondary-block">
            <div className="exp-block-top">
              <span className="exp-block-num">{GEMA_EXPERIENCE.index}</span>
              <span className="exp-block-rule" aria-hidden="true" />
              <span className="exp-block-tag">
                {GEMA_EXPERIENCE.chronologyTag}
              </span>
            </div>

            <h3 className="exp-gema-org">{GEMA_EXPERIENCE.organization}</h3>
            <div className="exp-gema-role-row">
              <span className="exp-gema-role">{GEMA_EXPERIENCE.role}</span>
              <span className="exp-gema-duration">
                {GEMA_EXPERIENCE.duration}
              </span>
            </div>

            <p className="body-copy exp-gema-desc">
              {GEMA_EXPERIENCE.description}
            </p>

            <div className="exp-gema-areas">
              <span className="eyebrow-meta exp-tags-label">WORK AREAS</span>
              <ul
                className="exp-tag-list exp-tag-list--subtle"
                aria-label="Work areas at Gema Technologies"
              >
                {GEMA_EXPERIENCE.workAreas.map((area) => (
                  <li key={area} className="exp-tag-item exp-tag-item--subtle">
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="exp-gema-learning">
              <h4 className="exp-learning-title">
                {GEMA_EXPERIENCE.learningTitle}
              </h4>
              <ul className="exp-learning-list">
                {GEMA_EXPERIENCE.learnings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="exp-narrative-footer">
          <ol
            className="exp-progression-track"
            aria-label="Career progression sequence"
          >
            {EXPERIENCE_META.progressionTrack.map((step, idx) => (
              <li key={step} className="exp-track-step">
                <span>{step}</span>
                {idx < EXPERIENCE_META.progressionTrack.length - 1 && (
                  <span className="exp-track-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>

          <p className="exp-closing-statement">
            {EXPERIENCE_META.closingStatement}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
