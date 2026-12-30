import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { MODEL_OPTIONS, formatEstimatedDownload } from '../data/models';
import { SYSTEM_REQUIREMENTS } from '../data/content';
import './SystemRequirements.css';

const RAM_OPTIONS = ['8 GB', '16 GB', '32 GB', 'More than 32 GB'];
const GPU_OPTIONS = ['Integrated graphics', 'Dedicated graphics'];
const OS_OPTIONS = ['Windows x64', 'macOS', 'Linux'];

function getCompatibilityGuidance({ ram, gpu, os }) {
  if (os !== 'Windows x64') {
    return `${os} is not supported in the current release (Windows x64 only). Wider operating system support is being explored for the future.`;
  }

  const ramNote =
    ram === '8 GB'
      ? '8 GB may feel constrained when running local AI models alongside other applications. 16 GB is recommended for a more comfortable experience, pending broader hardware testing.'
      : '16 GB or more is well aligned with our recommended memory target for a more comfortable local experience, pending broader hardware testing.';

  const gpuNote =
    gpu === 'Dedicated graphics'
      ? 'Dedicated graphics can help accelerate local model inference depending on GPU capability, drivers, and available memory.'
      : 'Integrated graphics rely more heavily on system memory and CPU capability; performance depends on your processor and selected models.';

  return `${ramNote} ${gpuNote}`;
}

export function SystemRequirements() {
  const [visionEnabled, setVisionEnabled] = useState(true);
  const [showSpecs, setShowSpecs] = useState(false);
  const [showCompat, setShowCompat] = useState(false);

  const [ram, setRam] = useState('16 GB');
  const [gpu, setGpu] = useState('Integrated graphics');
  const [os, setOs] = useState('Windows x64');

  const selectedModels = MODEL_OPTIONS.filter(
    (m) => m.required || (m.id === 'vision' && visionEnabled)
  );
  const totalGb = selectedModels.reduce((sum, m) => sum + m.sizeGb, 0);
  const maxTotalGb = MODEL_OPTIONS.reduce((sum, m) => sum + m.sizeGb, 0);

  return (
    <section className="requirements" aria-labelledby="requirements-heading">
      <div className="container">
        <div className="requirements__header">
          <h2 id="requirements-heading" className="section-heading">
            Make DocuMind yours.
          </h2>
          <p className="section-subcopy">
            Choose the AI capabilities you need and estimate your initial
            download.
          </p>
        </div>

        {/* Interactive Download Size Calculator */}
        <div className="calc">
          <div className="calc__list">
            {MODEL_OPTIONS.map((model) => {
              const checked = model.required || visionEnabled;
              return (
                <label
                  key={model.id}
                  className={`calc__option${checked ? ' is-selected' : ''}${
                    model.required ? ' is-required' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={model.required}
                    onChange={() => {
                      if (!model.required) setVisionEnabled((prev) => !prev);
                    }}
                    className="sr-only"
                  />
                  <span className={`calc__check${checked ? ' is-checked' : ''}`} aria-hidden="true">
                    {checked && <Check size={13} strokeWidth={2.4} />}
                  </span>

                  <div className="calc__info">
                    <div className="calc__title-row">
                      <span className="calc__capability">{model.capability}</span>
                      <span className="calc__badge">
                        {model.required ? 'Required' : 'Optional'}
                      </span>
                    </div>
                    <span className="calc__model">{model.modelName}</span>
                    <span className="calc__desc">{model.description}</span>
                  </div>

                  <span className="calc__size">{model.sizeLabel}</span>
                </label>
              );
            })}
          </div>

          <div className="calc__summary">
            <div className="calc__total-row">
              <div>
                <span className="calc__total-label">Estimated AI model download</span>
                <span className="calc__total-sub">
                  {visionEnabled
                    ? 'Without image understanding: approximately 2.8 GB'
                    : 'Includes core text and PDF understanding models'}
                </span>
              </div>
              <motion.span
                key={totalGb}
                className="calc__total-value"
                initial={{ opacity: 0.4, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                aria-live="polite"
              >
                {formatEstimatedDownload(totalGb)}
              </motion.span>
            </div>

            <div className="calc__bar" aria-hidden="true">
              {MODEL_OPTIONS.map((model) => {
                const active = model.required || visionEnabled;
                const widthPct = (model.sizeGb / maxTotalGb) * 100;
                return (
                  <motion.span
                    key={model.id}
                    className={`calc__segment calc__segment--${model.id}`}
                    animate={{ width: active ? `${widthPct}%` : '0%', opacity: active ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                );
              })}
            </div>

            <p className="calc__note">
              Installer size and third-party service downloads (MongoDB and
              Ollama) are separate from AI model estimates. Total installation
              storage may exceed the download size.
            </p>
          </div>
        </div>

        {/* Collapsible Hardware Compatibility Guide */}
        <div className="requirements__box">
          <button
            type="button"
            className="requirements__trigger"
            aria-expanded={showCompat}
            aria-controls="compat-panel"
            onClick={() => setShowCompat((prev) => !prev)}
          >
            <div className="requirements__trigger-text">
              <h3 className="requirements__title">Can your computer run DocuMind?</h3>
              <p className="requirements__subtitle">
                Interactive hardware compatibility guide (no device data collected)
              </p>
            </div>
            <ChevronDown
              size={18}
              className={`requirements__icon${showCompat ? ' is-open' : ''}`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {showCompat && (
              <motion.div
                id="compat-panel"
                className="requirements__content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.26 }}
              >
                <div className="compat">
                  <div className="compat__group">
                    <span className="compat__label">Operating system</span>
                    <div className="compat__options">
                      {OS_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className={`compat__pill${os === option ? ' is-active' : ''}`}
                          onClick={() => setOs(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="compat__group">
                    <span className="compat__label">Memory (RAM)</span>
                    <div className="compat__options">
                      {RAM_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className={`compat__pill${ram === option ? ' is-active' : ''}`}
                          onClick={() => setRam(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="compat__group">
                    <span className="compat__label">Graphics</span>
                    <div className="compat__options">
                      {GPU_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className={`compat__pill${gpu === option ? ' is-active' : ''}`}
                          onClick={() => setGpu(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="compat__result" aria-live="polite">
                    {getCompatibilityGuidance({ ram, gpu, os })}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collapsible Full System Requirements */}
        <div className="requirements__box">
          <button
            type="button"
            className="requirements__trigger"
            aria-expanded={showSpecs}
            aria-controls="requirements-panel"
            onClick={() => setShowSpecs((prev) => !prev)}
          >
            <div className="requirements__trigger-text">
              <h3 className="requirements__title">System requirements summary</h3>
              <p className="requirements__subtitle">
                Windows x64 · Local AI model downloads · Guided setup details
              </p>
            </div>
            <ChevronDown
              size={18}
              className={`requirements__icon${showSpecs ? ' is-open' : ''}`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {showSpecs && (
              <motion.div
                id="requirements-panel"
                className="requirements__content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.26 }}
              >
                <dl className="requirements__list">
                  {SYSTEM_REQUIREMENTS.map((item) => (
                    <div key={item.label} className="requirements__row">
                      <dt className="requirements__term">{item.label}</dt>
                      <dd className="requirements__value">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="requirements__footnote">
                  Performance depends on your processor capability, memory,
                  graphics hardware, model configuration, and available system
                  resources.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
