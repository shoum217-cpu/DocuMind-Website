import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import './RagArchitecture.css';

const STAGES = [
  // Phase A — Document Processing
  {
    id: 'pdf',
    phase: 'A',
    phaseLabel: 'Document Processing',
    step: 1,
    short: 'PDF document',
    title: 'PDF document',
    description:
      'You add a study file such as Data Structures.pdf inside your local DocuMind workspace.',
  },
  {
    id: 'extract',
    phase: 'A',
    phaseLabel: 'Document Processing',
    step: 2,
    short: 'Text extraction',
    title: 'Text extraction',
    description:
      'DocuMind extracts readable text from the PDF pages locally on your computer.',
  },
  {
    id: 'chunk',
    phase: 'A',
    phaseLabel: 'Document Processing',
    step: 3,
    short: 'Chunking',
    title: 'Document chunking',
    description:
      'Long text is split into smaller, overlapping chunks so relevant sections can be matched precisely.',
  },
  {
    id: 'embed-doc',
    phase: 'A',
    phaseLabel: 'Document Processing',
    step: 4,
    short: 'Embeddings',
    title: 'Vector embedding generation',
    description:
      'Nomic Embed Text converts each chunk into a compact numeric vector capturing its meaning.',
  },
  {
    id: 'store',
    phase: 'A',
    phaseLabel: 'Document Processing',
    step: 5,
    short: 'Local DB',
    title: 'Local MongoDB storage',
    description:
      'Document chunks and their vectors are stored in your local MongoDB instance — never uploaded to a cloud server.',
  },
  // Phase B — Question Answering
  {
    id: 'question',
    phase: 'B',
    phaseLabel: 'Question Answering',
    step: 6,
    short: 'Question',
    title: 'User question',
    description:
      'You ask a question such as “How does a stack work?” in your study chat.',
  },
  {
    id: 'embed-query',
    phase: 'B',
    phaseLabel: 'Question Answering',
    step: 7,
    short: 'Query vector',
    title: 'Query embedding',
    description:
      'Your question is transformed into a vector using the same local embedding model.',
  },
  {
    id: 'retrieve',
    phase: 'B',
    phaseLabel: 'Question Answering',
    step: 8,
    short: 'Similarity',
    title: 'Semantic retrieval (cosine similarity)',
    description:
      'DocuMind compares the query vector against stored chunk vectors to find the closest matches.',
  },
  {
    id: 'context',
    phase: 'B',
    phaseLabel: 'Question Answering',
    step: 9,
    short: 'Context',
    title: 'Relevant document context',
    description:
      'The most relevant chunks are selected as context (smaller files can also pass complete document context).',
  },
  {
    id: 'llm',
    phase: 'B',
    phaseLabel: 'Question Answering',
    step: 10,
    short: 'Local LLM',
    title: 'Local LLM inference',
    description:
      'Ollama runs the local Qwen model with your question and selected context on your hardware.',
  },
  {
    id: 'answer',
    phase: 'B',
    phaseLabel: 'Question Answering',
    step: 11,
    short: 'Answer',
    title: 'Generated answer',
    description:
      'DocuMind streams a concise, grounded explanation back into your workspace.',
  },
];

const EASE = [0.22, 1, 0.36, 1];
const STEP_INTERVAL_MS = 1900;

export function RagArchitecture() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const prefersReduced = useReducedMotion();

  const current = STAGES[stepIndex];
  const progress = ((stepIndex + 1) / STAGES.length) * 100;

  useEffect(() => {
    if (!isPlaying || !isInView || prefersReduced) return undefined;

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => {
        if (prev >= STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, STEP_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isPlaying, isInView, stepIndex, prefersReduced]);

  const handleTogglePlay = () => {
    if (stepIndex >= STAGES.length - 1 && !isPlaying) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const handleReplay = () => {
    setStepIndex(0);
    setIsPlaying(!prefersReduced);
  };

  const handleSelectStep = (idx) => {
    setIsPlaying(false);
    setStepIndex(idx);
  };

  const phaseA = STAGES.filter((s) => s.phase === 'A');
  const phaseB = STAGES.filter((s) => s.phase === 'B');

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="rag"
      aria-labelledby="rag-heading"
    >
      <div className="container">
        <div className="rag__header">
          <h2 id="rag-heading" className="section-heading">
            What happens behind the scenes?
          </h2>
          <p className="section-subcopy">
            Discover how DocuMind turns your study materials into relevant
            answers, directly on your computer.
          </p>
        </div>

        <div className="rag__shell">
          {/* Interactive Controls */}
          <div className="rag__toolbar">
            <div className="rag__phase-indicator">
              <span className="rag__phase-badge">
                Phase {current.phase} · {current.phaseLabel}
              </span>
              <span className="rag__step-counter">
                Step {stepIndex + 1} of {STAGES.length}
              </span>
            </div>

            <div className="rag__controls">
              <button
                type="button"
                className="rag__ctrl-btn"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                className="rag__ctrl-btn rag__ctrl-icon"
                onClick={() => handleSelectStep(Math.max(0, stepIndex - 1))}
                disabled={stepIndex === 0}
                aria-label="Previous stage"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="rag__ctrl-btn rag__ctrl-icon"
                onClick={() => handleSelectStep(Math.min(STAGES.length - 1, stepIndex + 1))}
                disabled={stepIndex === STAGES.length - 1}
                aria-label="Next stage"
              >
                <ChevronRight size={16} />
              </button>
              <button
                type="button"
                className="rag__ctrl-btn rag__ctrl-icon"
                onClick={handleReplay}
                aria-label="Replay pipeline animation"
                title="Replay"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          <div className="rag__progress-track" aria-hidden="true">
            <motion.div
              className="rag__progress-fill"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: EASE }}
            />
          </div>

          {/* Visual Pipeline Stage */}
          <div className="rag__stage">
            <div className="rag__visual-grid">
              {/* Left: Phase A live visualization */}
              <div className={`rag__card${current.phase === 'A' ? ' is-phase-active' : ''}`}>
                <span className="rag__card-label">Phase A · Document Processing</span>
                <div className="rag__doc-sim">
                  <motion.div
                    className="rag__pdf-box"
                    animate={{
                      opacity: stepIndex >= 0 ? 1 : 0.4,
                      scale: stepIndex === 0 ? 1.03 : 1,
                    }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <span className="rag__pdf-name">Data Structures.pdf</span>
                    <div className="rag__pdf-lines">
                      <span className={stepIndex >= 1 ? 'is-lit' : ''} />
                      <span className={stepIndex >= 1 ? 'is-lit' : ''} />
                      <span className={stepIndex >= 1 ? 'is-lit' : ''} />
                    </div>
                  </motion.div>

                  <div className="rag__chunks">
                    {['Stacks (LIFO)', 'Queues (FIFO)', 'Trees & Graphs'].map(
                      (chunk, i) => {
                        const isMatched = i === 0 && stepIndex >= 7;
                        const isVectorized = stepIndex >= 3;
                        return (
                          <motion.div
                            key={chunk}
                            className={`rag__chunk${isMatched ? ' is-matched' : ''}${
                              isVectorized ? ' is-vector' : ''
                            }`}
                            animate={{
                              opacity: stepIndex >= 2 ? 1 : 0.25,
                              y: stepIndex >= 2 ? 0 : 8,
                            }}
                            transition={{
                              duration: 0.32,
                              delay: i * 0.05,
                              ease: EASE,
                            }}
                          >
                            <span className="rag__chunk-title">{chunk}</span>
                            <span className="rag__chunk-meta">
                              {isVectorized ? `[0.${i + 2}4, -0.${i + 6}1, ...]` : `Chunk ${i + 1}`}
                            </span>
                          </motion.div>
                        );
                      }
                    )}
                  </div>

                  <motion.div
                    className={`rag__db-box${stepIndex === 4 || stepIndex === 7 ? ' is-active' : ''}`}
                    animate={{
                      opacity: stepIndex >= 4 ? 1 : 0.35,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>Local MongoDB</span>
                    <span className="rag__db-sub">Stored on your device</span>
                  </motion.div>
                </div>
              </div>

              {/* Right: Phase B live visualization */}
              <div className={`rag__card${current.phase === 'B' ? ' is-phase-active' : ''}`}>
                <span className="rag__card-label">Phase B · Question Answering</span>
                <div className="rag__qa-sim">
                  <motion.div
                    className={`rag__bubble rag__bubble--q${stepIndex === 5 || stepIndex === 6 ? ' is-active' : ''}`}
                    animate={{
                      opacity: stepIndex >= 5 ? 1 : 0.3,
                      y: stepIndex >= 5 ? 0 : 6,
                    }}
                    transition={{ duration: 0.32, ease: EASE }}
                  >
                    <span className="rag__bubble-meta">
                      {stepIndex >= 6 ? 'Query → [0.23, -0.59, ...]' : 'Student question'}
                    </span>
                    <p>How does a stack work?</p>
                  </motion.div>

                  <motion.div
                    className={`rag__context-box${stepIndex >= 7 && stepIndex <= 8 ? ' is-active' : ''}`}
                    animate={{ opacity: stepIndex >= 7 ? 1 : 0.28 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="rag__bubble-meta">Retrieved context</span>
                    <p>
                      {stepIndex >= 8
                        ? 'Matched chunk: “Stacks (LIFO) — elements are pushed and popped from the top.”'
                        : 'Comparing cosine similarity across local chunks…'}
                    </p>
                  </motion.div>

                  <motion.div
                    className={`rag__llm-bar${stepIndex === 9 ? ' is-active' : ''}`}
                    animate={{ opacity: stepIndex >= 9 ? 1 : 0.3 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>Local LLM · Ollama (Qwen)</span>
                    <span className="rag__db-sub">
                      {stepIndex === 9 ? 'Generating locally…' : 'Ready'}
                    </span>
                  </motion.div>

                  <motion.div
                    className={`rag__bubble rag__bubble--a${stepIndex === 10 ? ' is-active' : ''}`}
                    animate={{
                      opacity: stepIndex >= 10 ? 1 : 0.22,
                      y: stepIndex >= 10 ? 0 : 6,
                    }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <span className="rag__bubble-meta">DocuMind answer</span>
                    <p>
                      A stack follows the Last In, First Out principle. The most
                      recently added element is removed first.
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Active Stage Explanation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="rag__explanation"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                aria-live="polite"
              >
                <h3 className="rag__exp-title">
                  {current.step}. {current.title}
                </h3>
                <p className="rag__exp-desc">{current.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Clickable Stage Navigation Chips */}
          <div className="rag__steps-wrap">
            <div className="rag__steps-group">
              <span className="rag__steps-heading">Phase A</span>
              <div className="rag__steps-row">
                {phaseA.map((stage) => {
                  const idx = stage.step - 1;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      className={`rag__step-chip${idx === stepIndex ? ' is-active' : ''}${
                        idx < stepIndex ? ' is-done' : ''
                      }`}
                      onClick={() => handleSelectStep(idx)}
                    >
                      <span>{stage.step}</span>
                      {stage.short}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rag__steps-group">
              <span className="rag__steps-heading">Phase B</span>
              <div className="rag__steps-row">
                {phaseB.map((stage) => {
                  const idx = stage.step - 1;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      className={`rag__step-chip${idx === stepIndex ? ' is-active' : ''}${
                        idx < stepIndex ? ' is-done' : ''
                      }`}
                      onClick={() => handleSelectStep(idx)}
                    >
                      <span>{stage.step}</span>
                      {stage.short}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <p className="rag__disclaimer">
          Illustrative demonstration of the local retrieval-augmented generation
          (RAG) path. Depending on document size, DocuMind may also supply
          complete document context directly.
        </p>
      </div>
    </section>
  );
}
