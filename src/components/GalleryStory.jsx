import { EditorialImage } from './EditorialImage';

export function GalleryStory({ item, onSelect, isClone = false }) {
  const titleText = item.title || item.event;

  return (
    <figure
      className={`stage-slide stage-slide--${item.proportion || 'editorial'}`}
      aria-hidden={isClone || undefined}
    >
      <button
        type="button"
        className="stage-slide-btn"
        onClick={() => onSelect?.(item)}
        tabIndex={isClone ? -1 : 0}
        aria-label={item.label ? `${titleText} — ${item.label}` : titleText}
      >
        <div className="stage-slide-media">
          <EditorialImage
            src={item.src}
            alt={isClone ? '' : item.alt}
            aspectRatio={item.aspectRatio}
            objectPosition={item.objectPosition}
            fit={item.fit || 'cover'}
            orientation={item.orientation}
            placeholderLabel={item.placeholderLabel}
            frameMeta={titleText}
            tone={item.tone}
            className="stage-slide-img"
          />

          <figcaption className="stage-slide-overlay">
            <span className="stage-slide-event">{titleText}</span>
            {item.label && (
              <span className="stage-slide-label">{item.label}</span>
            )}
          </figcaption>
        </div>
      </button>
    </figure>
  );
}
