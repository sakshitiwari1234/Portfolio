import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { CURRENTLY_DATA } from '../data/site';

export function Currently() {
  return (
    <section
      id="currently"
      className="section section-rule currently-section"
    >
      <div className="container">
        <Reveal className="currently-header">
          <div>
            <SectionLabel
              number={CURRENTLY_DATA.sectionNumber}
              label="CURRENTLY"
            />
            <h2 className="heading-section currently-heading">
              {CURRENTLY_DATA.heading}
            </h2>
          </div>
          <p className="editorial-quote currently-caption">
            {CURRENTLY_DATA.caption}
          </p>
        </Reveal>

        <div className="curiosity-groups">
          {CURRENTLY_DATA.groups.map((group, groupIdx) => (
            <Reveal
              key={group.id}
              delay={groupIdx * 80}
              className="curiosity-group"
            >
              <div className="curiosity-group-aside">
                <span className="curiosity-group-label">{group.label}</span>
              </div>

              <ol
                className="curiosity-editorial-list"
                aria-label={`${group.label} topics`}
              >
                {group.items.map((topic, idx) => (
                  <li key={topic} className="curiosity-row">
                    <span className="curiosity-row-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="curiosity-row-title">{topic}</span>
                    <span className="curiosity-row-arrow" aria-hidden="true">
                      →
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
