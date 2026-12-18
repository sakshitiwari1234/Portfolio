import { CertificateItem } from '../components/CertificateItem';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import {
  ARCHIVE_META,
  CAREER_DIRECTION,
  LEARNING_ITEMS,
  TECHNICAL_PROFILE,
} from '../data/certificates';

export function LearningArchive() {
  const hasCodolioUrl = Boolean(TECHNICAL_PROFILE.url);

  return (
    <section id="archive" className="section archive-section">
      <div className="container">
        <Reveal className="archive-header">
          <div className="archive-header-left">
            <span className="archive-ghost-number" aria-hidden="true">
              {ARCHIVE_META.sectionNumber}
            </span>
            <div>
              <SectionLabel
                number={ARCHIVE_META.sectionNumber}
                label="LEARNING ARCHIVE"
              />
              <h2 className="heading-section archive-heading">
                {ARCHIVE_META.heading}
              </h2>
            </div>
          </div>

          <p className="body-copy archive-subheading">
            {ARCHIVE_META.subheading}
          </p>
        </Reveal>

        <Reveal delay={60} className="archive-list-shell">
          <ol className="archive-text-list">
            {LEARNING_ITEMS.map((item) => (
              <CertificateItem key={item.id} item={item} />
            ))}
          </ol>
        </Reveal>

        <Reveal delay={90} className="archive-direction-note">
          <span className="archive-direction-label">
            {CAREER_DIRECTION.heading}
          </span>
          <p className="archive-direction-pillars">
            {CAREER_DIRECTION.pillars.join(' · ')}
          </p>
          <p className="archive-direction-copy">{CAREER_DIRECTION.note}</p>
        </Reveal>

        <Reveal delay={110} className="archive-tech-profile">
          <h3 className="archive-profile-heading">
            {TECHNICAL_PROFILE.heading}
          </h3>

          {hasCodolioUrl && (
            <a
              href={TECHNICAL_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="archive-profile-link"
            >
              <span>{TECHNICAL_PROFILE.label}</span>
              <span className="archive-entry-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
