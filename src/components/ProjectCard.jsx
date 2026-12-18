import { ProjectVisual } from './ProjectVisuals';
import { Reveal } from './Reveal';

export function ProjectCard({ project, onSelect, delay = 0 }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className={`work-feature work-feature--${project.layout}`}
    >
      <div
        className="work-feature-media"
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Explore ${project.title}`}
      >
        <div className="work-feature-image-wrap">
          <ProjectVisual project={project} />
        </div>
      </div>

      <div className="work-feature-content">
        <div className="work-feature-meta-row">
          <span className="work-feature-num">{project.number}</span>
          <span className="work-feature-rule" aria-hidden="true" />
          <span className="work-feature-category">{project.category}</span>
          {project.year && <span className="work-feature-year">{project.year}</span>}
        </div>

        <h3 className="work-feature-title">{project.title}</h3>
        <p className="work-feature-descriptor">{project.descriptor}</p>
        <p className="body-copy work-feature-summary">{project.summary}</p>

        {project.architecture && (
          <p className="work-feature-arch">
            <span className="work-arch-label">ARCH</span>
            <span>{project.architecture}</span>
          </p>
        )}

        <p className="work-feature-stack">{project.tech.join(' · ')}</p>

        <button
          type="button"
          className="work-feature-cta editorial-link"
          onClick={() => onSelect(project)}
        >
          Explore project <span aria-hidden="true">→</span>
        </button>
      </div>
    </Reveal>
  );
}
