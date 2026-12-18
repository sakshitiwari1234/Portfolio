import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function TimelineItem({ milestone, index }) {
  const hasVisual = Boolean(milestone.visual?.src);
  const hasOverlap = hasVisual && Boolean(milestone.visual?.overlap);

  return (
    <Reveal
      as="li"
      delay={index * 75}
      className={`timeline-entry ${milestone.current ? 'is-current' : ''} ${
        hasOverlap ? 'has-overlap-media' : ''
      }`}
    >
      <div className="timeline-year-col">
        <span className="timeline-year-anchor">{milestone.year}</span>
      </div>

      <div className="timeline-axis" aria-hidden="true">
        <span className="timeline-node" />
      </div>

      <div className="timeline-content-col">
        <h3 className="timeline-title">{milestone.title}</h3>
        {milestone.subtitle && (
          <p className="timeline-subtitle">{milestone.subtitle}</p>
        )}
        <p className="body-copy timeline-description">{milestone.description}</p>

        {hasVisual && (
          <div
            className={`timeline-visual ${
              hasOverlap ? 'timeline-visual--overlap' : ''
            }`}
          >
            <EditorialImage
              src={milestone.visual.src}
              alt={milestone.visual.alt}
              aspectRatio={milestone.visual.aspectRatio}
              objectPosition={milestone.visual.objectPosition || '50% 50%'}
              fit={milestone.visual.fit || 'cover'}
              frameMeta={milestone.visual.frameMeta}
              tone={milestone.visual.tone}
            />
          </div>
        )}
      </div>
    </Reveal>
  );
}
