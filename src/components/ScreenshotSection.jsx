import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, Crop, RotateCcw } from 'lucide-react';
import { SCREENSHOT_STEPS } from '../data/content';
import './ScreenshotSection.css';

export function ScreenshotSection() {
  const cardRef = useRef(null);
  const timersRef = useRef([]);
  const isInView = useInView(cardRef, { once: true, amount: 0.35 });
  // stage: 0 = idle, 1 = selecting, 2 = captured, 3 = step1, 4 = step2, 5 = step3 highlighted
  const [stage, setStage] = useState(0);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const playSequence = () => {
    clearTimers();
    setStage(1);
    timersRef.current.push(
      window.setTimeout(() => setStage(2), 450),
      window.setTimeout(() => setStage(3), 850),
      window.setTimeout(() => setStage(4), 1200),
      window.setTimeout(() => setStage(5), 1550)
    );
  };

  useEffect(() => {
    if (isInView) {
      playSequence();
    }
    return clearTimers;
  }, [isInView]);

  const isSelected = stage >= 1;
  const isCaptured = stage >= 2;
  const visibleSteps = Math.max(0, stage - 2);

  return (
    <section className="screenshot" aria-labelledby="screenshot-heading">
      <div className="container screenshot__grid">
        <motion.div
          className="screenshot__copy"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="screenshot-heading" className="section-heading">
            Stuck on a question?
            <br />
            Just take a screenshot.
          </h2>
          <p className="section-subcopy">
            Paste a screenshot of a problem, diagram or code snippet and ask DocuMind
            to explain it step by step.
          </p>
          <p className="screenshot__note">
            Image understanding requires downloading the optional vision model
            (approximately 3.2 GB).
          </p>
        </motion.div>

        <motion.div
          ref={cardRef}
          className="screenshot__visual"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="screenshot-card">
            <div className="screenshot-card__header">
              <span className="screenshot-card__label">
                <Crop size={13} aria-hidden="true" />
                Capture &amp; explain
              </span>
              <button
                type="button"
                className="screenshot-card__replay"
                onClick={playSequence}
                aria-label="Replay screenshot explanation"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Replay
              </button>
            </div>

            {/* Stage 1 & 2: Sample question with animated selection rectangle */}
            <div className="screenshot-capture">
              <motion.div
                className={`screenshot-capture__box${isSelected ? ' is-selected' : ''}`}
                initial={false}
                animate={{
                  scale: isSelected ? 1 : 0.97,
                  opacity: 1,
                }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="capture-corner capture-corner--tl" aria-hidden="true" />
                <span className="capture-corner capture-corner--tr" aria-hidden="true" />
                <span className="capture-corner capture-corner--bl" aria-hidden="true" />
                <span className="capture-corner capture-corner--br" aria-hidden="true" />

                <span className="screenshot-card__prompt-caption">Solve</span>
                <p className="screenshot-card__equation">2x + 6 = 14</p>
              </motion.div>

              <motion.div
                className="screenshot-capture__status"
                initial={false}
                animate={{
                  opacity: isCaptured ? 1 : 0,
                  y: isCaptured ? 0 : 4,
                }}
                transition={{ duration: 0.25 }}
                aria-live="polite"
              >
                <Check size={13} aria-hidden="true" />
                <span>Captured in DocuMind</span>
              </motion.div>
            </div>

            {/* Stage 3–5: Step-by-step explanation */}
            <ol
              className="screenshot-card__steps"
              aria-label="Step-by-step explanation"
            >
              {SCREENSHOT_STEPS.map((step, idx) => {
                const isVisible = idx < visibleSteps;
                const isFinalHighlight =
                  idx === SCREENSHOT_STEPS.length - 1 && stage >= 5;

                return (
                  <motion.li
                    key={step.id}
                    className={`screenshot-step${isFinalHighlight ? ' is-final' : ''}`}
                    initial={false}
                    animate={{
                      opacity: isVisible ? 1 : 0.14,
                      y: isVisible ? 0 : 6,
                    }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="screenshot-step__expr">{step.expression}</span>
                    <span className="screenshot-step__note">{step.note}</span>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
