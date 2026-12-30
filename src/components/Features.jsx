import { useState } from 'react';
import { motion } from 'motion/react';
import { FEATURES_DATA } from '../data/content';
import './Features.css';

function SummariesMicro({ active }) {
  return (
    <div className="micro micro--summaries" aria-hidden="true">
      <div className={`micro-sum__source${active ? ' is-compressed' : ''}`}>
        <span className="micro-line w-100" />
        <span className="micro-line w-90" />
        <span className="micro-line w-95" />
        <span className="micro-line w-75" />
      </div>
      <div className={`micro-sum__result${active ? ' is-active' : ''}`}>
        <span className="micro-line micro-line--dark w-85" />
        <span className="micro-line micro-line--dark w-70" />
        <span className="micro-line micro-line--dark w-55" />
      </div>
    </div>
  );
}

function QuestionsMicro({ active }) {
  return (
    <div className="micro micro--questions" aria-hidden="true">
      <div className="micro-q__row">
        <span className="micro-q__radio" />
        <span className="micro-line w-55" />
      </div>
      <div className={`micro-q__row micro-q__row--answer${active ? ' is-selected' : ''}`}>
        <span className="micro-q__check-wrap">
          <svg viewBox="0 0 16 16" fill="none" className="micro-q__check-svg">
            <motion.path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </span>
        <span className="micro-line micro-line--dark w-65" />
      </div>
    </div>
  );
}

function FlashcardsMicro({ active }) {
  return (
    <div className="micro micro--flashcards" aria-hidden="true">
      <div className={`micro-deck${active ? ' is-active' : ''}`}>
        <div className="micro-deck__card micro-deck__card--back" />
        <div className="micro-deck__card micro-deck__card--mid" />
        <div className="micro-deck__card micro-deck__card--front">
          <span className="micro-deck__label">{active ? 'Stack' : 'LIFO'}</span>
        </div>
      </div>
    </div>
  );
}

function NotesMicro({ active }) {
  return (
    <div className="micro micro--notes" aria-hidden="true">
      <div className="micro-note">
        <span className="micro-note__text">Stack — LIFO ordering, top access</span>
        <span className="micro-note__highlight-wrap">
          <motion.span
            className="micro-note__highlight"
            initial={false}
            animate={{ scaleX: active ? 1 : 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </span>
      </div>
      <div className="micro-note">
        <span className="micro-note__text">Queue — FIFO ordering, front &amp; rear</span>
        <span className="micro-note__highlight-wrap">
          <motion.span
            className="micro-note__highlight"
            initial={false}
            animate={{ scaleX: active ? 0.88 : 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        </span>
      </div>
      <div className="micro-note">
        <span className="micro-note__text">Push / pop / enqueue / dequeue — O(1)</span>
        <svg className="micro-note__pencil" viewBox="0 0 24 24" fill="none">
          <motion.path
            d="M4 20l4-1 11-11-3-3L5 16l-1 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            initial={false}
            animate={{ x: active ? 0 : -8, opacity: active ? 0.85 : 0.35 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>
    </div>
  );
}

function FeatureCard({ feature, idx }) {
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const active = hovered || inView;

  const renderMicro = () => {
    switch (feature.id) {
      case 'summaries':
        return <SummariesMicro active={active} />;
      case 'questions':
        return <QuestionsMicro active={active} />;
      case 'flashcards':
        return <FlashcardsMicro active={active} />;
      case 'notes':
      default:
        return <NotesMicro active={active} />;
    }
  };

  return (
    <motion.article
      className={`feature-card${feature.wide ? ' feature-card--wide' : ''}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      onViewportEnter={() => setInView(true)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      transition={{
        duration: 0.42,
        delay: idx * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="feature-card__body">
        <h3 className="feature-card__title">{feature.title}</h3>
        <p className="feature-card__description">{feature.description}</p>
      </div>
      {renderMicro()}
    </motion.article>
  );
}

export function Features() {
  return (
    <section className="features" aria-labelledby="features-heading">
      <div className="container">
        <motion.h2
          id="features-heading"
          className="section-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          Built for how you revise.
        </motion.h2>

        <div className="features__grid">
          {FEATURES_DATA.map((feature, idx) => (
            <FeatureCard key={feature.id} feature={feature} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
