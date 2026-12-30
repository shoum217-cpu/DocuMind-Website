import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { RELEASE_CONFIG, RELEASE_META } from '../config/release';
import { useVideoPlayback } from '../context/VideoPlaybackContext';
import { WindowsIcon } from './WindowsIcon';
import { DownloadLink } from './DownloadLink';
import './DownloadSection.css';

export function DownloadSection() {
  const { watchDemo } = useVideoPlayback();
  const [showVerify, setShowVerify] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(RELEASE_CONFIG.sha256);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = RELEASE_CONFIG.sha256;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="download" className="download" aria-labelledby="download-heading">
      <div className="container">
        <motion.div
          className="download__card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="download-heading" className="download__title">
            Ready to study offline?
          </h2>
          <p className="download__description">
            Your documents. Your workspace. Your AI.
          </p>

          <div className="download__actions">
            <DownloadLink className="btn btn-white">
              <WindowsIcon size={13} />
              Download for Windows
            </DownloadLink>

            <button
              type="button"
              className="btn btn-dark-outline"
              onClick={watchDemo}
            >
              <Play size={14} strokeWidth={1.9} aria-hidden="true" />
              Watch demo
            </button>
          </div>

          <p className="download__meta">{RELEASE_META}</p>

          <a
            href={RELEASE_CONFIG.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="download__fallback-link"
          >
            Download from GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          {/* Subtle expandable SHA256 checksum verifier */}
          <div className="download__verify">
            <button
              type="button"
              className="download__verify-trigger"
              aria-expanded={showVerify}
              onClick={() => setShowVerify((p) => !p)}
            >
              <ShieldCheck size={14} aria-hidden="true" />
              Verify download
              <ChevronDown
                size={14}
                className={`download__verify-chevron${showVerify ? ' is-open' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {showVerify && (
                <motion.div
                  className="download__verify-panel"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="download__hash-box">
                    <span className="download__hash-label">
                      SHA256 ({RELEASE_CONFIG.installerFilename})
                    </span>
                    <div className="download__hash-row">
                      <code className="download__hash">{RELEASE_CONFIG.sha256}</code>
                      <button
                        type="button"
                        className="download__copy-btn"
                        onClick={handleCopyChecksum}
                        aria-live="polite"
                      >
                        {copied ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
