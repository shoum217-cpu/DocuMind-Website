import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Wifi, WifiOff } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/release';
import { Link } from '../context/RouterContext';
import './PrivacySection.css';

const OFFLINE_FEATURES = [
  'General AI conversations',
  'Document understanding',
  'Summaries',
  'Flashcards',
  'Practice questions',
  'Image understanding (when installed)',
  'Local chat history',
];

const COMPARISON_ROWS = [
  {
    feature: 'Offline availability',
    documind: 'Works offline after initial setup',
    cloud: 'Typically requires internet access',
  },
  {
    feature: 'Document processing',
    documind: 'Processed locally on your computer',
    cloud: 'Typically uploaded to provider servers',
  },
  {
    feature: 'Model inference',
    documind: 'Runs locally via Ollama',
    cloud: 'Runs on remote cloud infrastructure',
  },
  {
    feature: 'Internet dependency',
    documind: 'Needed for initial setup & model downloads',
    cloud: 'Required for most queries',
  },
  {
    feature: 'Initial model downloads',
    documind: 'Approx. 2.8 GB (+ 3.2 GB optional vision)',
    cloud: 'None required',
  },
  {
    feature: 'Local storage usage',
    documind: 'Higher (models + local database)',
    cloud: 'Minimal local storage',
  },
  {
    feature: 'Hardware dependency',
    documind: 'Depends on your CPU, RAM & GPU',
    cloud: 'Minimal — depends on provider capacity',
  },
  {
    feature: 'Account synchronization',
    documind: 'Local to each installation (no auto sync)',
    cloud: 'Typically syncs across devices',
  },
];

export function PrivacySection() {
  const [isOffline, setIsOffline] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section id="privacy" className="privacy" aria-labelledby="privacy-heading">
      <div className="container">
        <div className="privacy__intro">
          <h2 id="privacy-heading" className="section-heading">
            What happens when the
            <br />
            internet goes away?
          </h2>
          <p className="privacy__description">
            With DocuMind, your installed AI features continue working locally,
            even when you&apos;re offline.
          </p>
        </div>

        {/* Interactive Offline Simulation */}
        <div className="offline-sim">
          <div className="offline-sim__bar">
            <div className="offline-sim__status">
              <span
                className={`offline-sim__icon${isOffline ? ' is-offline' : ''}`}
                aria-hidden="true"
              >
                {isOffline ? <WifiOff size={16} /> : <Wifi size={16} />}
              </span>
              <div>
                <span className="offline-sim__state">
                  {isOffline ? 'Offline mode (simulated)' : 'Online mode (simulated)'}
                </span>
                <span className="offline-sim__sub">
                  {isOffline
                    ? 'Running locally · Installed features remain available'
                    : 'Internet available for initial setup and model downloads'}
                </span>
              </div>
            </div>

            <button
              type="button"
              className={`offline-sim__toggle${isOffline ? ' is-offline' : ''}`}
              aria-pressed={isOffline}
              onClick={() => setIsOffline((prev) => !prev)}
            >
              {isOffline ? 'Reconnect Wi-Fi' : 'Disconnect Wi-Fi'}
            </button>
          </div>

          <div className="offline-sim__body">
            <div className="offline-sim__workspace">
              <span className="offline-sim__eyebrow">
                Interactive simulation · Local study workspace
              </span>
              <p className="offline-sim__prompt">
                “Summarize the difference between BFS and DFS.”
              </p>
              <motion.div
                key={isOffline ? 'offline' : 'online'}
                className="offline-sim__answer"
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <p>
                  BFS explores level by level using a queue, making it ideal for
                  shortest paths in unweighted graphs. DFS explores branch by
                  branch using a stack or recursion.
                </p>
                <span className="offline-sim__indicator">
                  <span className="offline-sim__dot" aria-hidden="true" />
                  {isOffline
                    ? 'Processed locally with no internet connection'
                    : 'Processed locally on your device'}
                </span>
              </motion.div>
            </div>

            <div className="offline-sim__features">
              <span className="offline-sim__eyebrow">Installed feature status</span>
              <ul className="offline-sim__list">
                {OFFLINE_FEATURES.map((feature) => (
                  <li key={feature} className="offline-sim__item">
                    <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="offline-sim__note">
            Interactive simulation only — does not change your real network
            connection. Internet access is required for initial setup and
            downloading missing AI models. Read the full{' '}
            <Link to="/privacy" className="offline-sim__link">
              Privacy overview
            </Link>
            .
          </p>
        </div>

        {/* Expandable Comparison Table */}
        <div className="compare">
          <button
            type="button"
            className="compare__trigger"
            aria-expanded={showCompare}
            aria-controls="compare-panel"
            onClick={() => setShowCompare((prev) => !prev)}
          >
            <div>
              <h3 className="compare__title">A different way to study with AI.</h3>
              <p className="compare__subtitle">
                Compare DocuMind with a typical cloud-based AI assistant.
              </p>
            </div>
            <ChevronDown
              size={18}
              className={`compare__chevron${showCompare ? ' is-open' : ''}`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {showCompare && (
              <motion.div
                id="compare-panel"
                className="compare__panel"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28 }}
              >
                <div className="compare__table-wrap">
                  <table className="compare__table">
                    <thead>
                      <tr>
                        <th scope="col">Aspect</th>
                        <th scope="col">DocuMind</th>
                        <th scope="col">Typical cloud-based AI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_ROWS.map((row) => (
                        <tr key={row.feature}>
                          <th scope="row">{row.feature}</th>
                          <td>{row.documind}</td>
                          <td>{row.cloud}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="compare__note">
                  Cloud assistant behavior varies by provider, plan, and privacy
                  settings.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="privacy__tagline">{RELEASE_CONFIG.tagline}</p>
      </div>
    </section>
  );
}
