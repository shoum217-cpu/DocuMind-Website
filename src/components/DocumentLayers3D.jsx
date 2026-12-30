import { useRef } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import './DocumentLayers3D.css';

export function DocumentLayers3D() {
  const sceneRef = useRef(null);
  const isInView = useInView(sceneRef, { amount: 0.1 });
  const prefersReduced = useReducedMotion();

  // Cursor-responsive tilt (subtle, restrained)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [57, 49]);
  const tiltRotateZ = useTransform(smoothX, [-0.5, 0.5], [-40, -32]);

  // Gentle scroll separation between the 3 isometric layers
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start start', 'end start'],
  });
  const topSpread = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const midSpread = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const bottomSpread = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const handlePointerMove = (event) => {
    if (prefersReduced || !sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const animateFloat = !prefersReduced && isInView;

  return (
    <div
      ref={sceneRef}
      className="layers3d"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="img"
      aria-label="Layered isometric illustration showing a document flowing through a local frosted processing layer into the offline DocuMind AI engine."
    >
      {/* Subtle neutral stage glow behind the stack */}
      <div className="layers3d__stage-shadow" aria-hidden="true" />

      <motion.div
        className="layers3d__perspective"
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: tiltRotateX,
                rotateZ: tiltRotateZ,
              }
        }
        initial={prefersReduced ? false : { rotateX: 55, rotateZ: -38, opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Projection guides & data-flow pulses connecting the 3 layers */}
        <svg
          className="layers3d__guides"
          viewBox="0 0 280 280"
          fill="none"
          aria-hidden="true"
        >
          <line x1="20" y1="20" x2="20" y2="20" className="layers3d__guide-dot" />
        </svg>

        {/* Vertical dashed connector beams rendered in 3D space */}
        <div className="layers3d__pillars" aria-hidden="true">
          {['tl', 'tr', 'bl', 'br'].map((corner, idx) => (
            <div key={corner} className={`layers3d__pillar layers3d__pillar--${corner}`}>
              {animateFloat && (
                <span
                  className="layers3d__pulse"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                />
              )}
            </div>
          ))}
        </div>

        {/* BOTTOM LAYER — LOCAL AI PLATFORM */}
        <motion.div
          className="layers3d__layer-wrap layers3d__layer-wrap--bottom"
          style={prefersReduced ? undefined : { z: bottomSpread }}
          initial={prefersReduced ? false : { opacity: 0, translateZ: -118 }}
          animate={{ opacity: 1, translateZ: -74 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="layer layer--ai"
            animate={
              animateFloat
                ? { translateZ: [0, 3, 0] }
                : { translateZ: 0 }
            }
            transition={{
              duration: 6.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg
              className="layer__circuit"
              viewBox="0 0 220 220"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M24 62H72L86 76H134L148 62H196M24 158H72L86 144H134L148 158H196M62 24V72M158 24V72M62 196V148M158 196V148"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <rect
                x="78"
                y="78"
                width="64"
                height="64"
                rx="14"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
              />
              <circle cx="24" cy="62" r="2.5" fill="rgba(255,255,255,0.32)" />
              <circle cx="196" cy="62" r="2.5" fill="rgba(255,255,255,0.32)" />
              <circle cx="24" cy="158" r="2.5" fill="rgba(255,255,255,0.32)" />
              <circle cx="196" cy="158" r="2.5" fill="rgba(255,255,255,0.32)" />
            </svg>
            <div className="layer__ai-core">
              <img
                src="/logo.png"
                alt=""
                width={469}
                height={388}
                className="layer__ai-logo"
              />
            </div>
            <span className="layer__edge-label">LOCAL AI</span>
          </motion.div>
        </motion.div>

        {/* MIDDLE LAYER — FROSTED PROCESSING GLASS */}
        <motion.div
          className="layers3d__layer-wrap layers3d__layer-wrap--mid"
          style={prefersReduced ? undefined : { z: midSpread }}
          initial={prefersReduced ? false : { opacity: 0, translateZ: -20 }}
          animate={{ opacity: 1, translateZ: 2 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="layer layer--glass"
            animate={
              animateFloat
                ? { translateZ: [0, 6, 0] }
                : { translateZ: 0 }
            }
            transition={{
              duration: 5.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.35,
            }}
          >
            <div className="layer__glass-grid" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="layer__glass-bars" aria-hidden="true">
              <div className="layer__glass-bar layer__glass-bar--w70" />
              <div className="layer__glass-bar layer__glass-bar--w45" />
              <div className="layer__glass-bar layer__glass-bar--w82" />
            </div>
            <span className="layer__glass-sheen" aria-hidden="true" />
            <span className="layer__edge-label layer__edge-label--dark">PROCESS</span>
          </motion.div>
        </motion.div>

        {/* TOP LAYER — WHITE FLOATING DOCUMENT */}
        <motion.div
          className="layers3d__layer-wrap layers3d__layer-wrap--top"
          style={prefersReduced ? undefined : { z: topSpread }}
          initial={prefersReduced ? false : { opacity: 0, translateZ: 128 }}
          animate={{ opacity: 1, translateZ: 78 }}
          transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="layer layer--doc"
            animate={
              animateFloat
                ? { translateZ: [0, 8, 0] }
                : { translateZ: 0 }
            }
            transition={{
              duration: 4.9,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.7,
            }}
          >
            <span className="layer__fold" aria-hidden="true" />
            <div className="layer__doc-header" aria-hidden="true">
              <span className="layer__doc-title" />
              <span className="layer__doc-sub" />
            </div>
            <div className="layer__doc-media" aria-hidden="true" />
            <div className="layer__doc-lines" aria-hidden="true">
              <span className="w-92" />
              <span className="w-80" />
              <span className="w-86" />
              <span className="w-60" />
            </div>
            <span className="layer__edge-label layer__edge-label--dark">PDF</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
