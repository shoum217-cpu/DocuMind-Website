import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { RELEASE_META } from '../config/release';
import { useVideoPlayback } from '../context/VideoPlaybackContext';
import { WindowsIcon } from './WindowsIcon';
import { DownloadLink } from './DownloadLink';
import { DocumentLayers3D } from './DocumentLayers3D';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];

export function Hero() {
  const { watchDemo } = useVideoPlayback();

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 className="hero__title">
            <span className="hero__mask">
              <motion.span
                className="hero__line"
                initial={{ opacity: 0, y: '105%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              >
                Learn anywhere.
              </motion.span>
            </span>
            <span className="hero__mask">
              <motion.span
                className="hero__line hero__line--muted"
                initial={{ opacity: 0, y: '105%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
              >
                Stay offline.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35, ease: EASE }}
          >
            Turn PDFs and screenshots into explanations, summaries, flashcards
            and practice questions. Powered by AI that runs locally on your
            computer.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.45, ease: EASE }}
          >
            <DownloadLink className="btn btn-primary hero__btn">
              <WindowsIcon size={13} />
              Download for Windows
            </DownloadLink>
            <button
              type="button"
              className="btn btn-secondary hero__btn-secondary"
              onClick={watchDemo}
            >
              <Play size={14} strokeWidth={1.9} className="hero__btn-arrow" aria-hidden="true" />
              Watch demo
            </button>
          </motion.div>

          <motion.p
            className="hero__meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.58, ease: EASE }}
          >
            {RELEASE_META}
          </motion.p>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
        >
          <DocumentLayers3D />
        </motion.div>
      </div>
    </section>
  );
}
