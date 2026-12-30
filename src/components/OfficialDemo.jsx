import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { RELEASE_CONFIG, isDownloadAvailable } from '../config/release';
import { useVideoPlayback } from '../context/VideoPlaybackContext';
import { WindowsIcon } from './WindowsIcon';
import { DownloadLink } from './DownloadLink';
import './OfficialDemo.css';

const VIDEO_SRC = '/DocuMind-Official-Demo.mp4';
const POSTER_SRC = '/screenshots/workspace.png';
const PLAYBACK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];
const EASE = [0.22, 1, 0.36, 1];

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function OfficialDemo() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const hideTimerRef = useRef(null);

  const { setIsDemoPlaying, registerPlayHandler } = useVideoPlayback();

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [speedMenuOpen, setSpeedMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPipActive, setIsPipActive] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasError, setHasError] = useState(false);

  const pipSupported =
    typeof document !== 'undefined' &&
    Boolean(document.pictureInPictureEnabled);

  const clearHideTimer = () => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const scheduleHideControls = useCallback(() => {
    clearHideTimer();
    if (!isPlaying || speedMenuOpen) return;
    hideTimerRef.current = window.setTimeout(() => {
      setShowControls(false);
    }, 2400);
  }, [isPlaying, speedMenuOpen]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    scheduleHideControls();
  }, [scheduleHideControls]);

  const attemptPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    setHasError(false);
    setIsEnded(false);
    setHasStarted(true);
    try {
      await video.play();
    } catch {
      // Browser autoplay policy prevented playback; user can press visible play button
      setIsPlaying(false);
      setShowControls(true);
    }
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
      }
      attemptPlay();
    } else {
      video.pause();
    }
  }, [attemptPlay]);

  const handleReplay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setIsEnded(false);
    attemptPlay();
  }, [attemptPlay]);

  const handleRetry = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setHasError(false);
    video.load();
    attemptPlay();
  }, [attemptPlay]);

  const handleSeek = (event) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const nextTime = Number(event.target.value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    setIsEnded(false);
    revealControls();
  };

  const skipBy = (delta) => {
    const video = videoRef.current;
    if (!video) return;
    const target = Math.max(0, Math.min(video.duration || duration || 0, video.currentTime + delta));
    video.currentTime = target;
    setCurrentTime(target);
    revealControls();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    revealControls();
  };

  const handleVolumeChange = (event) => {
    const video = videoRef.current;
    if (!video) return;
    const nextVol = Number(event.target.value);
    video.volume = nextVol;
    video.muted = nextVol === 0;
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
    revealControls();
  };

  const handleRateChange = (rate) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = rate;
    setPlaybackRate(rate);
    setSpeedMenuOpen(false);
    revealControls();
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
    revealControls();
  };

  const togglePip = async () => {
    const video = videoRef.current;
    if (!video || !pipSupported) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch {
      // Ignore PiP errors
    }
    revealControls();
  };

  // Register explicit Watch Demo jump-and-play handler
  useEffect(() => {
    registerPlayHandler(attemptPlay);
    return () => registerPlayHandler(null);
  }, [registerPlayHandler, attemptPlay]);

  // Sync playing status with global context (pauses screenshot slideshow while playing)
  useEffect(() => {
    setIsDemoPlaying(isPlaying);
    return () => setIsDemoPlaying(false);
  }, [isPlaying, setIsDemoPlaying]);

  // Manage controls visibility while playing/paused
  useEffect(() => {
    if (isPlaying && !speedMenuOpen) {
      scheduleHideControls();
    } else {
      clearHideTimer();
      setShowControls(true);
    }
    return clearHideTimer;
  }, [isPlaying, speedMenuOpen, scheduleHideControls]);

  // Fullscreen & PiP listeners
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Pause when browser tab becomes hidden
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Pause inline playback when substantially outside viewport (unless fullscreen/PiP)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry &&
          entry.intersectionRatio < 0.15 &&
          videoRef.current &&
          !videoRef.current.paused &&
          !document.fullscreenElement &&
          !document.pictureInPictureElement
        ) {
          videoRef.current.pause();
        }
      },
      { threshold: [0, 0.15, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scoped keyboard shortcuts when player container has focus
  const handleKeyDown = (event) => {
    const tag = event.target.tagName;
    if (tag === 'INPUT' && event.target.type === 'range') {
      if (event.key === 'Escape') {
        setSpeedMenuOpen(false);
      }
      return;
    }

    switch (event.key) {
      case ' ':
      case 'k':
      case 'K':
        event.preventDefault();
        togglePlay();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        skipBy(-5);
        break;
      case 'ArrowRight':
        event.preventDefault();
        skipBy(5);
        break;
      case 'm':
      case 'M':
        event.preventDefault();
        toggleMute();
        break;
      case 'f':
      case 'F':
        event.preventDefault();
        toggleFullscreen();
        break;
      case 'Escape':
        if (speedMenuOpen) {
          setSpeedMenuOpen(false);
        } else if (document.fullscreenElement) {
          document.exitFullscreen();
        }
        break;
      default:
        break;
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const bufferedPercent = duration > 0 ? (bufferedEnd / duration) * 100 : 0;

  return (
    <section id="demo" className="demo" aria-labelledby="demo-section-heading">
      <div className="container">
        <div className="demo__header">
          <motion.h2
            id="demo-section-heading"
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            See DocuMind in action.
          </motion.h2>
          <motion.p
            className="section-subcopy demo__subcopy"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          >
            From uploading your first document to understanding your toughest
            questions. Explore how DocuMind brings your study materials to life.
          </motion.p>
        </div>

        <motion.div
          className="demo__frame-wrap"
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
        >
          <div
            ref={containerRef}
            className={`player${isPlaying ? ' is-playing' : ''}${
              isFullscreen ? ' is-fullscreen' : ''
            }`}
            tabIndex={0}
            aria-label="DocuMind official demonstration video player"
            onKeyDown={handleKeyDown}
            onMouseMove={revealControls}
            onMouseLeave={() => isPlaying && !speedMenuOpen && setShowControls(false)}
            onFocus={revealControls}
          >
            <video
              ref={videoRef}
              className="player__video"
              src={VIDEO_SRC}
              poster={POSTER_SRC}
              preload="none"
              playsInline
              onClick={togglePlay}
              onPlay={() => {
                setIsPlaying(true);
                setHasStarted(true);
                setIsEnded(false);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setIsEnded(true);
                setShowControls(true);
              }}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                setCurrentTime(v.currentTime);
                if (v.buffered.length > 0) {
                  setBufferedEnd(v.buffered.end(v.buffered.length - 1));
                }
              }}
              onProgress={(e) => {
                const v = e.currentTarget;
                if (v.buffered.length > 0) {
                  setBufferedEnd(v.buffered.end(v.buffered.length - 1));
                }
              }}
              onEnterPictureInPicture={() => setIsPipActive(true)}
              onLeavePictureInPicture={() => setIsPipActive(false)}
              onError={() => {
                setHasError(true);
                setIsPlaying(false);
              }}
            />

            {/* Poster overlay + centered play button before playback begins */}
            <AnimatePresence>
              {!hasStarted && !hasError && (
                <motion.button
                  type="button"
                  className="player__poster-overlay"
                  onClick={attemptPlay}
                  aria-label="Play official DocuMind demonstration video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE }}
                >
                  <span className="player__big-play">
                    <span className="player__pulse-ring" aria-hidden="true" />
                    <Play size={28} fill="currentColor" strokeWidth={1.5} className="player__big-play-icon" />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Graceful Error State */}
            <AnimatePresence>
              {hasError && (
                <motion.div
                  className="player__status-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AlertCircle size={28} strokeWidth={1.6} aria-hidden="true" />
                  <p className="player__status-title">Unable to load the demo video.</p>
                  <p className="player__status-sub">
                    Check that the video file is accessible and try again.
                  </p>
                  <button
                    type="button"
                    className="btn btn-white btn-sm"
                    onClick={handleRetry}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Retry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Completion Overlay */}
            <AnimatePresence>
              {isEnded && !hasError && (
                <motion.div
                  className="player__status-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <button
                    type="button"
                    className="player__dismiss"
                    onClick={() => setIsEnded(false)}
                    aria-label="Dismiss completion overlay"
                  >
                    <X size={18} />
                  </button>
                  <h3 className="player__ended-title">Ready to try DocuMind?</h3>
                  <p className="player__status-sub">
                    Bring offline AI to your study sessions.
                  </p>
                  <div className="player__ended-actions">
                    <DownloadLink className="btn btn-white btn-sm">
                      <WindowsIcon size={13} />
                      Download for Windows
                    </DownloadLink>
                    <button
                      type="button"
                      className="btn btn-dark-outline btn-sm"
                      onClick={handleReplay}
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      Replay demo
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Custom Controls Bar */}
            {hasStarted && !hasError && (
              <div
                className={`player__controls${showControls ? ' is-visible' : ''}`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="player__seek-wrap">
                  <div className="player__seek-track" aria-hidden="true">
                    <span
                      className="player__seek-buffered"
                      style={{ width: `${bufferedPercent}%` }}
                    />
                    <span
                      className="player__seek-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={duration || 0}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    className="player__seek-input"
                    aria-label="Seek video timeline"
                  />
                </div>

                <div className="player__controls-row">
                  <div className="player__group">
                    <button
                      type="button"
                      className="player__ctrl-btn"
                      onClick={isEnded ? handleReplay : togglePlay}
                      aria-label={isEnded ? 'Replay' : isPlaying ? 'Pause' : 'Play'}
                    >
                      {isEnded ? (
                        <RotateCcw size={17} />
                      ) : isPlaying ? (
                        <Pause size={17} fill="currentColor" strokeWidth={1.6} />
                      ) : (
                        <Play size={17} fill="currentColor" strokeWidth={1.6} />
                      )}
                    </button>

                    <div className="player__volume">
                      <button
                        type="button"
                        className="player__ctrl-btn"
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMuted || volume === 0 ? (
                          <VolumeX size={17} />
                        ) : (
                          <Volume2 size={17} />
                        )}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="player__volume-slider"
                        aria-label="Volume"
                      />
                    </div>

                    <span className="player__time" aria-live="off">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="player__group">
                    <div className="player__speed">
                      <button
                        type="button"
                        className="player__ctrl-btn player__speed-btn"
                        onClick={() => setSpeedMenuOpen((prev) => !prev)}
                        aria-expanded={speedMenuOpen}
                        aria-label={`Playback speed ${playbackRate}x`}
                      >
                        {playbackRate}x
                      </button>

                      <AnimatePresence>
                        {speedMenuOpen && (
                          <motion.div
                            className="player__speed-menu"
                            role="menu"
                            aria-label="Playback speed"
                            initial={{ opacity: 0, y: 6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            transition={{ duration: 0.16 }}
                          >
                            {PLAYBACK_RATES.map((rate) => (
                              <button
                                key={rate}
                                type="button"
                                role="menuitemradio"
                                aria-checked={rate === playbackRate}
                                className={`player__speed-option${
                                  rate === playbackRate ? ' is-active' : ''
                                }`}
                                onClick={() => handleRateChange(rate)}
                              >
                                {rate}x
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {pipSupported && (
                      <button
                        type="button"
                        className={`player__ctrl-btn${isPipActive ? ' is-active' : ''}`}
                        onClick={togglePip}
                        aria-label={isPipActive ? 'Exit Picture-in-Picture' : 'Picture-in-Picture'}
                      >
                        <PictureInPicture2 size={17} />
                      </button>
                    )}

                    <button
                      type="button"
                      className="player__ctrl-btn"
                      onClick={toggleFullscreen}
                      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    >
                      {isFullscreen ? <Minimize size={17} /> : <Maximize size={17} />}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
