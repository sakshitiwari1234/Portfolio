import { useEffect, useRef } from 'react';
import { EditorialImage } from './EditorialImage';

export function DetailModal({ modal, onClose }) {
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!modal) return;
    previousFocusRef.current = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="detail-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="detail-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="detail-modal-header">
          <span className="eyebrow-meta">{modal.eyebrow}</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="detail-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            CLOSE ×
          </button>
        </div>

        {modal.customVisual ? (
          <div className="detail-modal-media">{modal.customVisual}</div>
        ) : (
          modal.image && (
            <div className="detail-modal-media">
              <EditorialImage
                src={modal.image.src}
                alt={modal.image.alt}
                aspectRatio={modal.image.aspectRatio || '16 / 10'}
                objectPosition={modal.image.objectPosition || '50% 50%'}
                fit={modal.image.fit || 'contain'}
                orientation={modal.image.orientation}
                placeholderLabel={modal.image.placeholderLabel}
                frameMeta={modal.image.frameMeta}
                tone={modal.image.tone || 'warm'}
              />
            </div>
          )
        )}

        {modal.gallery && modal.gallery.length > 1 && !modal.customVisual && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">SCREENS</h4>
            <div className="modal-gallery-grid">
              {modal.gallery.slice(1).map((shot) => (
                <figure key={shot.src} className="modal-gallery-item">
                  <EditorialImage
                    src={shot.src}
                    alt={shot.alt}
                    aspectRatio={shot.aspectRatio || '16 / 9'}
                    fit="contain"
                    tone="warm"
                  />
                  {shot.caption && (
                    <figcaption className="modal-gallery-caption">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}

        <h3 id="detail-modal-title" className="detail-modal-title">
          {modal.title}
        </h3>

        {modal.subtitle && <p className="detail-modal-subtitle">{modal.subtitle}</p>}

        {modal.problem && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">PROBLEM</h4>
            <p className="modal-section-copy">{modal.problem}</p>
          </div>
        )}

        {modal.contribution && modal.contribution.length > 0 && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">MY CONTRIBUTION</h4>
            {modal.contributionLead && (
              <p className="modal-section-lead">{modal.contributionLead}</p>
            )}
            <ul className="modal-bullet-list">
              {modal.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {modal.workflow && modal.workflow.length > 0 && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">TECHNICAL WORKFLOW</h4>
            <ol className="modal-workflow-list">
              {modal.workflow.map((step, index) => (
                <li key={step} className="modal-workflow-step">
                  <span className="modal-workflow-badge">{step}</span>
                  {index < modal.workflow.length - 1 && (
                    <span className="modal-workflow-arrow" aria-hidden="true">
                      ↓
                    </span>
                  )}
                </li>
              ))}
            </ol>
            {modal.architecture && (
              <p className="modal-arch-line">
                <span>ARCHITECTURE:</span> {modal.architecture}
              </p>
            )}
          </div>
        )}

        {modal.dataset && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">DATASET</h4>
            <p className="modal-section-copy">{modal.dataset.description}</p>
            <div className="modal-split-row">
              {modal.dataset.splits.map((split) => (
                <div key={split.label} className="modal-split-item">
                  <span className="modal-split-val">{split.value}</span>
                  <span className="modal-split-label">{split.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.results && (
          <div className="modal-section-block modal-results-box">
            <h4 className="modal-section-label">RESULTS / STATUS</h4>
            <p className="modal-results-headline">{modal.results.headline}</p>
            <p className="modal-results-framing">{modal.results.framing}</p>
            {modal.results.metrics && (
              <div className="modal-metrics-row">
                {modal.results.metrics.map((m) => (
                  <div key={m.label} className="modal-metric-cell">
                    <span className="modal-metric-label">{m.label}</span>
                    <span className="modal-metric-val">{m.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {modal.challenges && modal.challenges.length > 0 && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">CHALLENGES &amp; WHAT I LEARNED</h4>
            <ul className="modal-bullet-list">
              {modal.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {modal.metaRows && modal.metaRows.length > 0 && (
          <dl className="detail-modal-dl">
            {modal.metaRows.map((row) => (
              <div key={row.label} className="detail-modal-dl-row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {modal.status && !modal.results && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">CURRENT STATUS</h4>
            <p className="modal-section-copy">{modal.status}</p>
          </div>
        )}

        {modal.note && (
          <div className="detail-modal-note">
            <p>{modal.note}</p>
          </div>
        )}

        {modal.tags && modal.tags.length > 0 && (
          <div className="modal-section-block">
            <h4 className="modal-section-label">TECHNOLOGIES</h4>
            <ul className="project-tech-list">
              {modal.tags.map((tag) => (
                <li key={tag} className="project-tech-tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        )}

        {modal.link && (
          <div className="modal-link-row">
            <a
              href={modal.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              {modal.link.label} <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
