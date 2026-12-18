import { useEffect, useRef, useState } from 'react';
import { DetailModal } from './DetailModal';
import { GalleryStory } from './GalleryStory';

export function HorizontalGallery({
  items = [],
  sectionLabel,
  ariaLabel,
  headerLeft = null,
  driftSpeed = 28,
  variant = 'editorial',
  prevLabel = 'Scroll gallery left',
  nextLabel = 'Scroll gallery right',
  emptyNotice = '',
}) {
  const viewportRef = useRef(null);
  const firstSetRef = useRef(null);
  const scrollFloatRef = useRef(0);
  const pausedRef = useRef(false);
  const manualLockUntilRef = useRef(0);

  const [activeItem, setActiveItem] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const hasItems = Array.isArray(items) && items.length > 0;

  useEffect(() => {
    pausedRef.current = isPaused || Boolean(activeItem);
  }, [isPaused, activeItem]);

  useEffect(() => {
    if (!hasItems) return;
    const viewport = viewportRef.current;
    const firstSet = firstSetRef.current;
    if (!viewport || !firstSet) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 861px)');

    let reducedMotion = reducedMotionQuery.matches;
    const onMotionChange = (event) => {
      reducedMotion = event.matches;
    };
    reducedMotionQuery.addEventListener?.('change', onMotionChange);

    let rafId = null;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const canAutoDrift =
        !pausedRef.current &&
        now >= manualLockUntilRef.current &&
        !reducedMotion &&
        desktopQuery.matches;

      if (canAutoDrift) {
        const loopWidth = firstSet.offsetWidth;
        if (loopWidth > 0) {
          scrollFloatRef.current += driftSpeed * dt;
          if (scrollFloatRef.current >= loopWidth) {
            scrollFloatRef.current -= loopWidth;
          }
          viewport.scrollLeft = scrollFloatRef.current;
        }
      } else {
        scrollFloatRef.current = viewport.scrollLeft;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      reducedMotionQuery.removeEventListener?.('change', onMotionChange);
    };
  }, [driftSpeed, hasItems]);

  const handleManualStep = (direction) => {
    if (!hasItems) return;
    const viewport = viewportRef.current;
    const firstSet = firstSetRef.current;
    if (!viewport || !firstSet) return;

    const isDesktopLoop = window.matchMedia('(min-width: 861px)').matches;
    const loopWidth = firstSet.offsetWidth;
    const delta = Math.min(viewport.clientWidth * 0.42, 420) * direction;
    let target = viewport.scrollLeft + delta;

    if (isDesktopLoop && loopWidth > 0) {
      if (target < 0) {
        viewport.scrollLeft += loopWidth;
        scrollFloatRef.current = viewport.scrollLeft;
        target = viewport.scrollLeft + delta;
      } else if (target >= loopWidth) {
        viewport.scrollLeft -= loopWidth;
        scrollFloatRef.current = viewport.scrollLeft;
        target = viewport.scrollLeft + delta;
      }
    } else {
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      target = Math.max(0, Math.min(target, maxScroll));
    }

    manualLockUntilRef.current = performance.now() + 650;
    scrollFloatRef.current = target;
    viewport.scrollTo({ left: target, behavior: 'smooth' });
  };

  const handleViewportScroll = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    if (pausedRef.current || !window.matchMedia('(min-width: 861px)').matches) {
      scrollFloatRef.current = viewport.scrollLeft;
    }
  };

  const handleKeyDown = (event) => {
    if (!hasItems) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleManualStep(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleManualStep(-1);
    }
  };

  const activeTitle = activeItem ? activeItem.title || activeItem.event : '';
  const modalData = activeItem
    ? {
        eyebrow: activeItem.label
          ? `${sectionLabel} · ${activeItem.label}`
          : sectionLabel,
        title: activeTitle,
        image: {
          src: activeItem.src,
          alt: activeItem.alt,
          aspectRatio: activeItem.aspectRatio,
          objectPosition: activeItem.objectPosition,
          fit: 'contain',
          orientation: activeItem.orientation,
          placeholderLabel: activeItem.placeholderLabel,
          frameMeta: activeItem.label
            ? `${activeTitle} · ${activeItem.label}`
            : activeTitle,
          tone: activeItem.tone,
        },
      }
    : null;

  return (
    <div className={`horizontal-gallery horizontal-gallery--${variant}`}>
      <div className="container">
        <div className="stage-minimal-bar">
          <div className="gallery-header-slot">{headerLeft}</div>

          {hasItems && (
            <div
              className="stage-nav-controls"
              aria-label="Gallery navigation"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <button
                type="button"
                className="stage-nav-btn"
                onClick={() => handleManualStep(-1)}
                aria-label={prevLabel}
              >
                ←
              </button>
              <button
                type="button"
                className="stage-nav-btn"
                onClick={() => handleManualStep(1)}
                aria-label={nextLabel}
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>

      {hasItems ? (
        <div
          ref={viewportRef}
          className="stage-gallery-viewport"
          tabIndex={0}
          role="region"
          aria-roledescription="horizontal gallery"
          aria-label={ariaLabel}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onScroll={handleViewportScroll}
          onKeyDown={handleKeyDown}
        >
          <div className="stage-gallery-ribbon">
            <div ref={firstSetRef} className="stage-gallery-set">
              {items.map((item) => (
                <GalleryStory
                  key={item.id}
                  item={item}
                  onSelect={setActiveItem}
                />
              ))}
            </div>

            <div className="stage-gallery-set stage-gallery-set--clone">
              {items.map((item) => (
                <GalleryStory
                  key={`${item.id}-clone`}
                  item={item}
                  onSelect={setActiveItem}
                  isClone
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="container">
          <div
            className="gallery-empty-state"
            role="region"
            aria-label={ariaLabel}
          >
            <p className="gallery-empty-note">
              {emptyNotice || 'Photography archive ready for curation.'}
            </p>
          </div>
        </div>
      )}

      <DetailModal modal={modalData} onClose={() => setActiveItem(null)} />
    </div>
  );
}
