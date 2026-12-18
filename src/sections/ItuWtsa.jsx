import { HorizontalGallery } from '../components/HorizontalGallery';
import { Reveal } from '../components/Reveal';
import { ITU_WTSA_GALLERY, ITU_WTSA_META } from '../data/ituWtsa';

export function ItuWtsa() {
  return (
    <section id="itu-wtsa" className="section itu-section">
      <div className="container">
        <Reveal className="itu-top-bar">
          <span className="itu-section-tag">{ITU_WTSA_META.sectionLabel}</span>
          <span className="itu-top-meta">{ITU_WTSA_META.eyebrow}</span>
        </Reveal>

        <Reveal className="itu-masthead">
          <div className="itu-masthead-left">
            <p className="itu-eyebrow">{ITU_WTSA_META.eyebrow}</p>
            <h2 className="itu-heading">{ITU_WTSA_META.heading}</h2>
            <p className="itu-location">{ITU_WTSA_META.location}</p>
          </div>

          <div className="itu-masthead-right">
            <p className="itu-description">{ITU_WTSA_META.description}</p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <dl className="itu-details-row" aria-label="ITU-WTSA 2024 summary details">
            {ITU_WTSA_META.details.map((item) => (
              <div key={item.label} className="itu-detail-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <HorizontalGallery
        items={ITU_WTSA_GALLERY}
        sectionLabel={ITU_WTSA_META.sectionLabel}
        ariaLabel="ITU-WTSA 2024 documentary photography gallery"
        driftSpeed={24}
        variant="documentary"
        prevLabel="Scroll ITU-WTSA gallery left"
        nextLabel="Scroll ITU-WTSA gallery right"
        emptyNotice={ITU_WTSA_META.emptyNotice}
        headerLeft={
          <span className="itu-gallery-caption">
            {ITU_WTSA_META.galleryCaption}
          </span>
        }
      />
    </section>
  );
}
