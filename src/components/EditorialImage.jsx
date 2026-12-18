import { useEffect, useRef, useState } from 'react';

export function EditorialImage({
  src,
  alt,
  aspectRatio = '4 / 3',
  objectPosition = '50% 50%',
  fit = 'cover',
  orientation = '',
  isCutout = false,
  placeholderLabel = '[PHOTO PLACEHOLDER]',
  frameMeta = '',
  tone = 'warm',
  className = '',
  priority = false,
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const showImage = Boolean(src) && !hasError;
  const orientationClass = orientation ? `editorial-image--${orientation}` : '';
  const cutoutClass = isCutout ? 'editorial-image--cutout' : '';
  const fitClass = fit === 'contain' ? 'editorial-image--contain' : '';

  return (
    <div
      className={`editorial-image editorial-image--${tone} ${orientationClass} ${cutoutClass} ${fitClass} ${className}`.trim()}
      style={{ aspectRatio }}
    >
      {showImage ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`editorial-image-img ${loaded ? 'is-loaded' : ''}`}
          style={{
            objectPosition,
            objectFit: fit,
          }}
        />
      ) : (
        <div
          className="editorial-image-placeholder"
          role="img"
          aria-label={alt || placeholderLabel}
        >
          <svg
            viewBox="0 0 200 200"
            preserveAspectRatio="none"
            className="editorial-placeholder-grid"
            aria-hidden="true"
          >
            <line x1="20" y1="0" x2="20" y2="200" className="ph-line" />
            <line x1="180" y1="0" x2="180" y2="200" className="ph-line" />
            <line x1="0" y1="24" x2="200" y2="24" className="ph-line" />
            <line x1="0" y1="176" x2="200" y2="176" className="ph-line" />
            <line x1="20" y1="24" x2="180" y2="176" className="ph-diagonal" />
            <line x1="180" y1="24" x2="20" y2="176" className="ph-diagonal" />
            <circle cx="100" cy="100" r="24" className="ph-circle" />
          </svg>

          <div className="editorial-placeholder-content">
            <span className="editorial-placeholder-label">{placeholderLabel}</span>
            {frameMeta && <span className="editorial-placeholder-meta">{frameMeta}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
