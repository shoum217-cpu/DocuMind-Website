import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { APP_SCREENSHOTS } from '../data/content';
import { useVideoPlayback } from '../context/VideoPlaybackContext';
import './AppShowcase.css';

const AUTOPLAY_MS = 1700;
const SWIPE_THRESHOLD = 48;

export function AppShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [progressCycle, setProgressCycle] = useState(0);

  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const touchStartX = useRef(null);
  const lightboxTouchStartX = useRef(null);

  const baseId = useId();
  const prefersReduced = useReducedMotion();
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const { isDemoPlaying } = useVideoPlayback();

  const total = APP_SCREENSHOTS.length;
  const activeShot = APP_SCREENSHOTS[activeIndex] ?? APP_SCREENSHOTS[0];

  const isAutoPlaying =
    !userPaused &&
    !isHovered &&
    !hasFocusWithin &&
    isTabVisible &&
    isInView &&
    !lightboxOpen &&
    !isDemoPlaying &&
    !prefersReduced;

  const goToIndex = useCallback(
    (nextIdx) => {
      const wrapped = ((nextIdx % total) + total) % total;
      setActiveIndex(wrapped);
      setProgressCycle((c) => c + 1);
    },
    [total]
  );

  const handleNext = useCallback(() => goToIndex(activeIndex + 1), [activeIndex, goToIndex]);
  const handlePrev = useCallback(() => goToIndex(activeIndex - 1), [activeIndex, goToIndex]);

  // Preload next screenshot before transitioning
  useEffect(() => {
    const nextShot = APP_SCREENSHOTS[(activeIndex + 1) % total];
    if (!nextShot) return;
    const img = new Image();
    img.src = nextShot.src;
  }, [activeIndex, total]);

  // Pause when browser tab becomes inactive
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Strict-Mode-safe autoplay timer
  useEffect(() => {
    if (!isAutoPlaying) return undefined;

    const timerId = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setProgressCycle((c) => c + 1);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timerId);
  }, [isAutoPlaying, activeIndex, total, progressCycle]);

  // Lightbox keyboard handling, body scroll lock, and focus restoration
  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
        triggerRef.current?.focus();
      } else if (event.key === 'ArrowRight') {
        goToIndex(activeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        goToIndex(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, activeIndex, goToIndex]);

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  // Horizontal swipe gesture handlers for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
  };

  const handleLightboxTouchStart = (e) => {
    lightboxTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleLightboxTouchEnd = (e) => {
    if (lightboxTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? lightboxTouchStartX.current;
    const delta = lightboxTouchStartX.current - endX;
    lightboxTouchStartX.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
  };

  const handleFocusCapture = () => setHasFocusWithin(true);
  const handleBlurCapture = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setHasFocusWithin(false);
    }
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="appshowcase"
      aria-labelledby="appshowcase-heading"
    >
      <div className="container">
        <motion.div
          className="appshowcase__header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="appshowcase-heading" className="section-heading">
            Explore your workspace.
          </h2>
          <p className="section-subcopy">
            Everything you need to study, organized in one place.
          </p>
        </motion.div>

        <div
          className="appshowcase__carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
        >
          <div className="appshowcase__topbar">
            <div className="appshowcase__tablist-wrap">
              <div
                className="appshowcase__tabs"
                role="tablist"
                aria-label="DocuMind application views"
              >
                {APP_SCREENSHOTS.map((shot, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={shot.id}
                      id={`${baseId}-tab-${shot.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`${baseId}-panel`}
                      className={`appshowcase__tab${isActive ? ' is-active' : ''}`}
                      onClick={() => goToIndex(idx)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="appshowcase-active-pill"
                          className="appshowcase__tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="appshowcase__tab-label">{shot.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {!prefersReduced && (
              <button
                type="button"
                className="appshowcase__play-toggle"
                onClick={() => setUserPaused((prev) => !prev)}
                aria-label={userPaused ? 'Play screenshot slideshow' : 'Pause screenshot slideshow'}
                title={userPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {userPaused ? <Play size={14} /> : <Pause size={14} />}
                <span>{userPaused ? 'Play' : 'Pause'}</span>
              </button>
            )}
          </div>

          <motion.div
            className="appshowcase__shell"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${activeShot.id}`}
              className="appshowcase__frame"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                ref={triggerRef}
                type="button"
                className="appshowcase__viewport"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Enlarge ${activeShot.label} screenshot`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeShot.id}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width={activeShot.width}
                    height={activeShot.height}
                    decoding="async"
                    className="appshowcase__img"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.992 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>

                <span className="appshowcase__zoom-hint" aria-hidden="true">
                  <Maximize2 size={14} />
                  Click to enlarge
                </span>
              </button>

              <button
                type="button"
                className="appshowcase__arrow appshowcase__arrow--prev"
                onClick={handlePrev}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="appshowcase__arrow appshowcase__arrow--next"
                onClick={handleNext}
                aria-label="Next screenshot"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Progress indicators */}
            <div
              className="appshowcase__progress"
              role="tablist"
              aria-label="Slideshow progress"
            >
              {APP_SCREENSHOTS.map((shot, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    className={`appshowcase__dot${isActive ? ' is-active' : ''}`}
                    aria-label={`Show ${shot.label}`}
                    aria-pressed={isActive}
                    onClick={() => goToIndex(idx)}
                  >
                    {isActive ? (
                      <span
                        key={`${shot.id}-${progressCycle}`}
                        className={`appshowcase__dot-fill${
                          isAutoPlaying ? ' is-running' : ''
                        }`}
                        style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="appshowcase__footer">
              <p className="appshowcase__caption">{activeShot.caption}</p>
              <span className="appshowcase__counter">
                {activeIndex + 1} / {total}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeShot.label} screenshot preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="lightbox__content"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleLightboxTouchStart}
              onTouchEnd={handleLightboxTouchEnd}
            >
              <div className="lightbox__bar">
                <span className="lightbox__title">{activeShot.label}</span>
                <div className="lightbox__controls">
                  <button
                    type="button"
                    className="lightbox__icon-btn"
                    onClick={handlePrev}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="lightbox__counter">
                    {activeIndex + 1} / {total}
                  </span>
                  <button
                    type="button"
                    className="lightbox__icon-btn"
                    onClick={handleNext}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <button
                    type="button"
                    className="lightbox__icon-btn lightbox__close"
                    onClick={closeLightbox}
                    aria-label="Close enlarged screenshot"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="lightbox__stage">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeShot.id}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width={activeShot.width}
                    height={activeShot.height}
                    className="lightbox__img"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>

              <p className="lightbox__caption">{activeShot.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
