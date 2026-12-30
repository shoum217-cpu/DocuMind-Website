import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  FLASHCARD_DATA,
  NOTES_DATA,
  QUESTION_DATA,
  SHOWCASE_META,
  SHOWCASE_TABS,
  SUMMARY_DATA,
} from '../data/content';
import './ProductShowcase.css';

function SummaryPanel() {
  return (
    <div className="preview-summary">
      <motion.p
        className="preview-summary__lead"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {SUMMARY_DATA.lead}
      </motion.p>
      <div className="preview-summary__grid">
        {SUMMARY_DATA.points.map((point, idx) => (
          <motion.div
            key={point.term}
            className="preview-summary__item"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: 0.08 + idx * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h3 className="preview-summary__term">{point.term}</h3>
            <p className="preview-summary__detail">{point.detail}</p>
          </motion.div>
        ))}
      </div>
      <motion.p
        className="preview-summary__footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.24 }}
      >
        {SUMMARY_DATA.footer}
      </motion.p>
    </div>
  );
}

function QuestionsPanel() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedOption = QUESTION_DATA.options.find((opt) => opt.id === selectedId);

  return (
    <div className="preview-question">
      <p className="preview-question__prompt">{QUESTION_DATA.prompt}</p>

      <div className="preview-question__options" role="group" aria-label="Answer options">
        {QUESTION_DATA.options.map((option) => {
          const isSelected = selectedId === option.id;
          let stateClass = '';
          if (isSelected) {
            stateClass = option.isCorrect ? ' is-correct' : ' is-incorrect';
          }

          return (
            <motion.button
              key={option.id}
              type="button"
              className={`preview-option${stateClass}`}
              aria-pressed={isSelected}
              whileTap={{ scale: 0.985 }}
              onClick={() => setSelectedId(option.id)}
            >
              <span>{option.label}</span>
              <AnimatePresence>
                {isSelected && (
                  <motion.span
                    className="preview-option__icon"
                    aria-hidden="true"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                  >
                    {option.isCorrect ? <Check size={15} /> : <X size={15} />}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      <div className="preview-question__feedback" aria-live="polite">
        <AnimatePresence mode="wait">
          {selectedOption ? (
            <motion.p
              key={selectedOption.id}
              className={`preview-feedback-text ${
                selectedOption.isCorrect ? 'is-correct' : 'is-incorrect'
              }`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <strong>{selectedOption.isCorrect ? 'Correct.' : 'Not quite.'}</strong>{' '}
              {selectedOption.explanation}
            </motion.p>
          ) : (
            <motion.p
              key="hint"
              className="preview-feedback-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Select an answer to check your understanding.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function FlashcardsPanel() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const card = FLASHCARD_DATA[index];
  const total = FLASHCARD_DATA.length;

  const goTo = (nextIndex) => {
    setRevealed(false);
    setIndex(nextIndex);
  };

  const handlePrev = () => goTo((index - 1 + total) % total);
  const handleNext = () => goTo((index + 1) % total);

  return (
    <div className="preview-flashcard">
      <div className="preview-flashcard__scene">
        <button
          type="button"
          className={`preview-flashcard__flipper${revealed ? ' is-flipped' : ''}`}
          onClick={() => setRevealed((prev) => !prev)}
          aria-label={revealed ? 'Show flashcard prompt' : 'Reveal flashcard answer'}
        >
          <div className="preview-flashcard__face preview-flashcard__face--front">
            <span className="preview-flashcard__eyebrow">
              Prompt · Card {index + 1} of {total}
            </span>
            <p className="preview-flashcard__front">{card.front}</p>
            <span className="preview-flashcard__tap">Click card to flip</span>
          </div>

          <div className="preview-flashcard__face preview-flashcard__face--back">
            <span className="preview-flashcard__eyebrow">
              Answer · Card {index + 1} of {total}
            </span>
            <p className="preview-flashcard__back">{card.back}</p>
          </div>
        </button>
      </div>

      <div className="preview-flashcard__controls">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setRevealed((prev) => !prev)}
        >
          {revealed ? (
            <>
              <RotateCcw size={14} aria-hidden="true" />
              Show prompt
            </>
          ) : (
            'Reveal answer'
          )}
        </button>

        <div className="preview-flashcard__nav">
          <button
            type="button"
            className="preview-icon-btn"
            aria-label="Previous flashcard"
            onClick={handlePrev}
          >
            <ArrowLeft size={16} />
          </button>
          <span className="preview-flashcard__count" aria-live="polite">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            className="preview-icon-btn"
            aria-label="Next flashcard"
            onClick={handleNext}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function NotesPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = [
      NOTES_DATA.heading,
      '',
      ...NOTES_DATA.sections.flatMap((section) => [
        section.title,
        ...section.bullets.map((b) => `- ${b}`),
        '',
      ]),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text.trim());
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text.trim();
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="preview-notes">
      <div className="preview-notes__top">
        <h3 className="preview-notes__heading">{NOTES_DATA.heading}</h3>
        <button
          type="button"
          className="preview-notes__copy"
          onClick={handleCopy}
          aria-live="polite"
        >
          {copied ? (
            <>
              <Check size={14} aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" />
              Copy notes
            </>
          )}
        </button>
      </div>

      <div className="preview-notes__grid">
        {NOTES_DATA.sections.map((section, idx) => (
          <motion.div
            key={section.title}
            className="preview-notes__group"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: idx * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h4 className="preview-notes__title">{section.title}</h4>
            <ul className="preview-notes__list">
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState('summary');
  const baseId = useId();

  const renderPanel = () => {
    switch (activeTab) {
      case 'questions':
        return <QuestionsPanel />;
      case 'flashcards':
        return <FlashcardsPanel />;
      case 'notes':
        return <NotesPanel />;
      case 'summary':
      default:
        return <SummaryPanel />;
    }
  };

  return (
    <section id="product" className="showcase" aria-labelledby="demo-heading">
      <div className="container">
        <motion.div
          className="showcase__backdrop"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="showcase__window">
            <div className="showcase__topbar">
              <p id="demo-heading" className="showcase__meta">
                {SHOWCASE_META.label}
              </p>
              <span className="showcase__badge">Sample demo</span>
            </div>

            <div
              className="showcase__tabs"
              role="tablist"
              aria-label="Study preview modes"
            >
              {SHOWCASE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`${baseId}-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`${baseId}-panel-${tab.id}`}
                    className={`showcase__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="demo-active-tab-pill"
                        className="showcase__tab-pill"
                        transition={{ type: 'spring', stiffness: 430, damping: 35 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="showcase__tab-label">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              id={`${baseId}-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${activeTab}`}
              className="showcase__panel"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {renderPanel()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <p className="showcase__caption">{SHOWCASE_META.disclaimer}</p>
      </div>
    </section>
  );
}
