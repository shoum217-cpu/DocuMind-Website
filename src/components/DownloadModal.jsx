import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  ShieldCheck,
  X,
} from 'lucide-react';
import { RELEASE_CONFIG, RELEASE_META } from '../config/release';
import { useDownload } from '../context/DownloadContext';
import './DownloadModal.css';

const EASE = [0.22, 1, 0.36, 1];

export function DownloadModal() {
  const {
    isModalOpen,
    closeDownloadModal,
    goToInstallGuide,
    handleDownloadClick,
  } = useDownload();

  const [showVerify, setShowVerify] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isModalOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button for accessible keyboard navigation
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDownloadModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen, closeDownloadModal]);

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
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          className="dl-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dl-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeDownloadModal}
        >
          <motion.div
            className="dl-modal"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.26, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="dl-modal__close"
              onClick={closeDownloadModal}
              aria-label="Close download confirmation"
            >
              <X size={18} />
            </button>

            <motion.div
              className="dl-modal__icon-wrap"
              aria-hidden="true"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.05, ease: EASE }}
            >
              <motion.span
                className="dl-modal__icon-inner"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDownToLine size={24} strokeWidth={1.85} />
              </motion.span>
            </motion.div>

            <h2 id="dl-modal-title" className="dl-modal__title">
              Your download should begin shortly.
            </h2>

            <p className="dl-modal__desc">
              Thank you for downloading {RELEASE_CONFIG.appName}. Open{' '}
              <code>{RELEASE_CONFIG.installerFilename}</code> to begin
              installation.
            </p>

            <p className="dl-modal__meta">{RELEASE_META}</p>

            <div className="dl-modal__actions">
              <a
                href={RELEASE_CONFIG.installerUrl}
                download={RELEASE_CONFIG.installerFilename}
                className="btn btn-primary"
                onClick={(e) => handleDownloadClick(e, { openModal: false })}
              >
                <ArrowDownToLine size={15} aria-hidden="true" />
                Download again
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={goToInstallGuide}
              >
                <BookOpen size={15} aria-hidden="true" />
                View installation guide
              </button>
            </div>

            <div className="dl-modal__fallback">
              <a
                href={RELEASE_CONFIG.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dl-modal__github-link"
              >
                Download from GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            {/* Expandable SHA256 Verify Download section */}
            <div className="dl-modal__verify">
              <button
                type="button"
                className="dl-modal__verify-trigger"
                aria-expanded={showVerify}
                onClick={() => setShowVerify((p) => !p)}
              >
                <span className="dl-modal__verify-label">
                  <ShieldCheck size={14} aria-hidden="true" />
                  Verify download
                </span>
                <ChevronDown
                  size={15}
                  className={`dl-modal__chevron${showVerify ? ' is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {showVerify && (
                  <motion.div
                    className="dl-modal__verify-panel"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="dl-modal__verify-caption">
                      SHA256 checksum for{' '}
                      <code>{RELEASE_CONFIG.installerFilename}</code>:
                    </p>
                    <div className="dl-modal__hash-row">
                      <code className="dl-modal__hash">
                        {RELEASE_CONFIG.sha256}
                      </code>
                      <button
                        type="button"
                        className="dl-modal__copy-btn"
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="dl-modal__note">
              Note: The current installer is unsigned. After installing, an
              internet connection is required once to set up MongoDB, Ollama,
              and local AI models.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
