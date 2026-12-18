import { HorizontalGallery } from '../components/HorizontalGallery';
import { Reveal } from '../components/Reveal';
import { STAGE_GALLERY, STAGE_META } from '../data/gallery';

export function Stage() {
  return (
    <section id="stage" className="section section-rule stage-section">
      <div className="container">
        <Reveal className="stage-top-rule-row">
          <span className="eyebrow-meta">{STAGE_META.sectionLabel}</span>
          <span className="stage-top-line" aria-hidden="true" />
          <span className="stage-far-number">{STAGE_META.sectionNumber}</span>
        </Reveal>
      </div>

      <HorizontalGallery
        items={STAGE_GALLERY}
        sectionLabel={STAGE_META.sectionLabel}
        ariaLabel="On the stage anchoring photography archive"
        driftSpeed={28}
        variant="editorial"
        prevLabel="Scroll stage gallery left"
        nextLabel="Scroll stage gallery right"
        headerLeft={
          <h2 className="heading-section stage-heading">{STAGE_META.heading}</h2>
        }
      />
    </section>
  );
}
