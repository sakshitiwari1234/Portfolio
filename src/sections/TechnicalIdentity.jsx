import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { TECHNICAL_LEVELS, TECHNICAL_META } from '../data/technical';

export function TechnicalIdentity() {
  return (
    <section
      id="technical-identity"
      className="section section-rule tech-section"
    >
      <div className="container">
        <Reveal className="tech-header">
          <div>
            <SectionLabel
              number={TECHNICAL_META.sectionNumber}
              label="TECHNICAL IDENTITY"
            />
            <h2 className="heading-section tech-heading">
              {TECHNICAL_META.heading}
            </h2>
          </div>
          <p className="body-copy tech-subheading">
            {TECHNICAL_META.subheading}
          </p>
        </Reveal>

        <div className="tech-levels">
          {TECHNICAL_LEVELS.map((level, idx) => (
            <Reveal
              key={level.id}
              delay={idx * 70}
              className={`tech-level tech-level--${level.emphasis}`}
            >
              <div className="tech-level-meta">
                <span className="tech-level-num">{level.index}</span>
                <h3 className="tech-level-title">{level.title}</h3>
                <p className="tech-level-caption">{level.caption}</p>
              </div>

              <ul
                className="tech-level-items"
                aria-label={`${level.title} technologies`}
              >
                {level.items.map((item) => (
                  <li key={item} className="tech-item">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
