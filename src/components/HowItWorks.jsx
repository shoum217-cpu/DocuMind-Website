import { useCallback, useEffect, useRef, useState } from 'react';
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
import { useVideoPlayback } from '../context/VideoPlaybackContext';
import './HowItWorks.css';

const WALKTHROUGH_STEPS = [
  {
    id: 'welcome',
    number: '01',
    title: 'Welcome',
    description:
      'Open DocuMind and begin setting up your personal offline study workspace.',
    src: '/screenshots/setup/welcome.png',
    width: 1183,
    height: 787,
    alt: 'DocuMind setup wizard welcome screen.',
  },
  {
    id: 'system-check',
    number: '02',
    title: 'System Check',
    description:
      'DocuMind checks your device and identifies the components required for local AI processing.',
    src: '/screenshots/setup/system-check.png',
    width: 1182,
    height: 791,
    alt: 'DocuMind setup wizard checking system readiness.',
  },
  {
    id: 'components',
    number: '03',
    title: 'Required Components',
    description:
      'Follow the guided installation for MongoDB and Ollama, reusing existing installations when available.',
    src: '/screenshots/setup/components.png',
    width: 1178,
    height: 802,
    alt: 'DocuMind setup wizard configuring MongoDB and Ollama.',
  },
  {
    id: 'ai-models',
    number: '04',
    title: 'Choose AI Models',
    description:
      'Select the AI capabilities you need, including optional image understanding.',
    src: '/screenshots/setup/ai-models.png',
    width: 1173,
    height: 792,
    alt: 'DocuMind setup wizard AI model selection screen.',
  },
  {
    id: 'installation',
    number: '05',
    title: 'Installation',
    description:
      'Download the selected AI models and monitor installation progress.',
    src: '/screenshots/setup/installation.png',
    width: 1170,
    height: 792,
    alt: 'DocuMind setup wizard downloading and installing AI models.',
  },
  {
    id: 'complete',
    number: '06',
    title: 'Ready to Study',
    description:
      'Create your local account or sign in and start using DocuMind.',
    src: '/screenshots/setup/complete.png',
    width: 1185,
    height: 802,
    alt: 'DocuMind setup wizard completion screen.',
  },
];

const AUTOPLAY_MS = 4000;
const SWIPE_THRESHOLD = 48;
const EASE = [0.22, 1, 0.36, 1];

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState({});

  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const touchStartX = useRef(null);

  const isInView = useInView(sectionRef, { amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const { isDemoPlaying } = useVideoPlayback();

  const total = WALKTHROUGH_STEPS.length;
  const current = WALKTHROUGH_STEPS[activeIndex];
  const progress = ((activeIndex + 1) / total) * 100;

  const isAutoPlaying =
    !userPaused &&
    !isHovered &&
    isTabVisible &&
    isInView &&
    !lightboxOpen &&
    !isDemoPlaying &&
    !prefersReduced;

  const goToIndex = useCallback(
    (nextIdx) => {
      setActiveIndex(((nextIdx % total) + total) % total);
    },
    [total]
  );

  const handleNext = useCallback(() => goToIndex(activeIndex + 1), [activeIndex, goToIndex]);
  const handlePrev = useCallback(() => goToIndex(activeIndex - 1), [activeIndex, goToIndex]);

  // Preload next screenshot
  useEffect(() => {
    const next = WALKTHROUGH_STEPS[(activeIndex + 1) % total];
    if (!next) return;
    const img = new Image();
    img.src = next.src;
  }, [activeIndex, total]);

  // Pause when browser tab becomes inactive
  useEffect(() => {
    const onVisibility = () => setIsTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // 4-second automatic progression
  useEffect(() => {
    if (!isAutoPlaying) return undefined;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, activeIndex, total]);

  // Lightbox keyboard & scroll lock
  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
        triggerRef.current?.focus();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, handleNext, handlePrev]);

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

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

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    }
  };

  const imageFailed = Boolean(failedImages[current.id]);

  return (
    <section
      id="get-started"
      ref={sectionRef}
      className="how"
      aria-labelledby="how-heading"
    >
      <div className="container">
        <div className="how__header-row">
          <div className="how__header">
            <h2 id="how-heading" className="section-heading">
              From download to your
              <br />
              first conversation.
            </h2>
            <p className="section-subcopy">
              Windows x64 · Initial internet required for guided MongoDB and
              Ollama setup, ~2.8 GB required AI models (+ ~3.2 GB optional
              vision model), then offline use after setup. Note: the current
              installer is unsigned.
            </p>
          </div>

          {!prefersReduced && (
            <button
              type="button"
              className="how__play-btn"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Resume walkthrough' : 'Pause walkthrough'}
            >
              {userPaused ? <Play size={14} /> : <Pause size={14} />}
              <span>{userPaused ? 'Resume' : 'Pause'}</span>
            </button>
          )}
        </div>

        <div
          className="how__layout"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onKeyDown={handleKeyDown}
        >
          {/* Left: 6 interactive numbered steps (~40%) */}
          <div className="how__steps" role="tablist" aria-label="Installation steps">
            <div className="how__rail" aria-hidden="true">
              <motion.span
                className="how__rail-fill"
                animate={{ height: `${progress}%` }}
                transition={{ duration: 0.4, ease: EASE }}
              />
            </div>

            {WALKTHROUGH_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`how__step-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => goToIndex(idx)}
                >
                  <span className="how__step-num">{step.number}</span>
                  <div className="how__step-copy">
                    <span className="how__step-title">{step.title}</span>
                    <span className="how__step-desc">{step.description}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Actual setup wizard screenshot (~60%) */}
          <div className="how__preview">
            <div
              className="how__frame"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                ref={triggerRef}
                type="button"
                className="how__viewport"
                onClick={() => !imageFailed && setLightboxOpen(true)}
                aria-label={`Enlarge ${current.title} setup screenshot`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {imageFailed ? (
                    <motion.div
                      key={`${current.id}-fallback`}
                      className="how__fallback"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <strong>{current.title}</strong>
                      <p>{current.description}</p>
                    </motion.div>
                  ) : (
                    <motion.img
                      key={current.id}
                      src={current.src}
                      alt={current.alt}
                      width={current.width}
                      height={current.height}
                      decoding="async"
                      className="how__img"
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.992 }}
                      transition={{ duration: 0.42, ease: EASE }}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [current.id]: true }))
                      }
                    />
                  )}
                </AnimatePresence>

                {!imageFailed && (
                  <span className="how__zoom-hint" aria-hidden="true">
                    <Maximize2 size={14} />
                    Click to enlarge
                  </span>
                )}
              </button>
            </div>

            <div className="how__controls">
              <span className="how__counter">
                Step {activeIndex + 1} of {total} · {current.title}
              </span>
              <div className="how__nav-btns">
                <button
                  type="button"
                  className="how__nav-btn"
                  onClick={handlePrev}
                  aria-label="Previous setup step"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="how__nav-btn"
                  onClick={handleNext}
                  aria-label="Next setup step"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox for setup screenshots */}
      <AnimatePresence>
        {lightboxOpen && !imageFailed && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} setup screenshot`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="lightbox__content"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox__bar">
                <span className="lightbox__title">
                  {current.number} — {current.title}
                </span>
                <div className="lightbox__controls">
                  <button
                    type="button"
                    className="lightbox__icon-btn"
                    onClick={handlePrev}
                    aria-label="Previous setup screenshot"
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
                    aria-label="Next setup screenshot"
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
                <img
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className="lightbox__img"
                />
              </div>

              <p className="lightbox__caption">{current.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
