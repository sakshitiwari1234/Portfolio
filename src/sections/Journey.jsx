import { Reveal } from '../components/Reveal';
import { TimelineItem } from '../components/TimelineItem';
import { JOURNEY_META, JOURNEY_MILESTONES } from '../data/journey';

export function Journey() {
  return (
    <section id="journey" className="section section-rule journey-section">
      <div className="container journey-shell">
        <span className="journey-vertical-label" aria-hidden="true">
          {JOURNEY_META.sectionLabel}
        </span>

        <div className="journey-body">
          <Reveal className="journey-header">
            <div>
              <span className="eyebrow-meta journey-mobile-label">
                {JOURNEY_META.sectionLabel}
              </span>
              <h2 className="heading-section journey-heading">{JOURNEY_META.heading}</h2>
            </div>
            <p className="body-copy journey-intro">{JOURNEY_META.intro}</p>
          </Reveal>

          <ol className="journey-timeline">
            {JOURNEY_MILESTONES.map((milestone, index) => (
              <TimelineItem key={milestone.year} milestone={milestone} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
