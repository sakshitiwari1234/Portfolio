import { EditorialImage } from './EditorialImage';

function VisionRealEyeVisual({ project, compact = false }) {
  const { visual } = project;

  return (
    <div className={`cv-plate ${compact ? 'cv-plate--compact' : ''}`}>
      <div className="cv-plate-topbar">
        <span className="cv-plate-code">EXP.03 // SYNTHETIC VS. AUTHENTIC</span>
        <span className="cv-plate-spec">256 × 256 PX · NORMALIZED</span>
      </div>

      <div className="cv-screen-viewport">
        <EditorialImage
          src={visual.src}
          alt={visual.alt}
          aspectRatio={visual.aspectRatio || '16 / 7'}
          objectPosition={visual.objectPosition || '50% 82%'}
          fit={visual.fit || 'cover'}
          orientation={visual.orientation}
          tone={visual.tone || 'stone'}
        />
      </div>

      <div className="cv-plate-footer">
        <div className="cv-accuracy-pill">
          <span className="cv-acc-val">~65% TEST ACCURACY</span>
          <span className="cv-acc-note">BASELINE EXPERIMENT</span>
        </div>
        <div className="cv-metrics-inline">
          <span>P 65%</span>
          <span>R 64%</span>
          <span>F1 65%</span>
        </div>
      </div>
    </div>
  );
}

function FashionVyraVisual({ project, compact = false }) {
  const screens = project.gallery || [project.visual];
  const primary = screens[0] || project.visual;
  const secondary = screens.slice(1, 3);

  return (
    <div className={`vyra-plate ${compact ? 'vyra-plate--compact' : ''}`}>
      <div className="vyra-plate-topbar">
        <span className="vyra-plate-label">VISUAL SEARCH PIPELINE</span>
        <span className="vyra-plate-flow">IMAGE → UNDERSTANDING → SEARCH → DISCOVERY</span>
      </div>

      <div className="vyra-screens-layout">
        <div className="vyra-primary-screen">
          <div className="vyra-query-meta">
            <span>{primary.caption || 'DISCOVERY INTERFACE'}</span>
            <span>01</span>
          </div>
          <div className="vyra-query-frame">
            <EditorialImage
              src={primary.src}
              alt={primary.alt}
              aspectRatio={primary.aspectRatio || '1917 / 896'}
              objectPosition={primary.objectPosition || '50% 50%'}
              fit="contain"
              orientation="landscape"
              tone="warm"
            />
          </div>
        </div>

        {secondary.length > 0 && (
          <div className="vyra-secondary-grid">
            {secondary.map((shot, idx) => (
              <div key={shot.src} className="vyra-fragment">
                <EditorialImage
                  src={shot.src}
                  alt={shot.alt}
                  aspectRatio={shot.aspectRatio || '16 / 9'}
                  objectPosition={shot.objectPosition || '50% 50%'}
                  fit="contain"
                  orientation="landscape"
                  tone={idx === 0 ? 'stone' : 'sage'}
                />
                {shot.caption && (
                  <span className="vyra-fragment-tag">{shot.caption}</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectVisual({ project, compact = false }) {
  if (project.visualType === 'vision-real-eye') {
    return <VisionRealEyeVisual project={project} compact={compact} />;
  }
  if (project.visualType === 'fashion-vyra') {
    return <FashionVyraVisual project={project} compact={compact} />;
  }
  return (
    <EditorialImage
      src={project.visual.src}
      alt={project.visual.alt}
      aspectRatio={project.visual.aspectRatio}
      objectPosition={project.visual.objectPosition}
      fit={project.visual.fit || 'contain'}
      orientation={project.visual.orientation}
      placeholderLabel={project.visual.placeholderLabel}
      frameMeta={project.visual.frameMeta}
      tone={project.visual.tone}
      className="work-feature-img"
    />
  );
}
