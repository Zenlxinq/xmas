import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import HeartBurst from './HeartBurst.jsx';

export default function Envelope({ letter }) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState('sealed'); // sealed | opening | open
  const [typedLength, setTypedLength] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const openTimerRef = useRef(null);

  const fullText = [
    letter.salutation,
    '',
    ...letter.paragraphs.flatMap((p) => [p, '']),
    letter.closing,
    letter.signature,
  ].join('\n');

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (stage !== 'open') return undefined;
    if (prefersReduced) {
      setTypedLength(fullText.length);
      return undefined;
    }
    if (typedLength >= fullText.length) return undefined;

    const timer = setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 2, fullText.length));
    }, 24);

    return () => clearTimeout(timer);
  }, [stage, typedLength, fullText.length, prefersReduced]);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    setBurstKey((k) => k + 1);
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      setTypedLength(prefersReduced ? fullText.length : 0);
      setStage('open');
    }, prefersReduced ? 120 : 820);
  };

  const handleReplay = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setStage('sealed');
    setTypedLength(0);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  const isComplete = typedLength >= fullText.length;

  return (
    <div className="letter-stage">
      <AnimatePresence mode="wait">
        {stage !== 'open' ? (
          <motion.div
            key="envelope-view"
            className="envelope-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -24 }}
            transition={{ duration: 0.45 }}
          >
            <motion.div
              className="envelope-scene"
              onClick={handleOpen}
              whileHover={stage === 'sealed' ? { y: -8, scale: 1.02 } : undefined}
              whileTap={{ scale: 0.98 }}
              role="button"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              aria-label="Open love letter envelope"
            >
              <HeartBurst active={stage === 'opening'} burstKey={burstKey} />

              <span className="envelope-floral-left" aria-hidden="true">🌸🎀</span>
              <span className="envelope-floral-right" aria-hidden="true">💐✨</span>

              <div className="envelope-back" />

              {/* Letter card sliding out */}
              <motion.div
                className="envelope-letter-preview"
                animate={stage === 'opening' ? { y: -115, scale: 1.02 } : { y: 0, scale: 1 }}
                transition={{ delay: 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="font-hand" style={{ fontSize: '1.7rem', color: '#D98591', marginBottom: 6 }}>
                  {letter.salutation}
                </div>
                <div style={{ height: 6, width: '68%', background: '#F8DCE8', borderRadius: 99, margin: '10px auto' }} />
                <div style={{ height: 6, width: '82%', background: '#F8DCE8', borderRadius: 99, margin: '10px auto' }} />
                <div style={{ height: 6, width: '58%', background: '#F8DCE8', borderRadius: 99, margin: '10px auto' }} />
              </motion.div>

              <div className="envelope-pocket">
                <div className="envelope-pocket-left" />
                <div className="envelope-pocket-right" />
                <div className="envelope-pocket-bottom" />
              </div>

              {/* Animated top flap */}
              <motion.div
                className="envelope-flap"
                animate={stage === 'opening' ? { rotateX: 175 } : { rotateX: 0 }}
                transition={{ duration: 0.52, ease: 'easeInOut' }}
              >
                <div className="envelope-flap-shape" />
              </motion.div>

              {/* Heart wax seal */}
              <motion.div
                className="wax-seal"
                animate={
                  stage === 'opening'
                    ? { scale: 1.5, opacity: 0, rotate: -18 }
                    : { scale: [1, 1.06, 1], opacity: 1, rotate: 0 }
                }
                transition={
                  stage === 'opening'
                    ? { duration: 0.35 }
                    : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <Heart size={26} fill="currentColor" />
              </motion.div>
            </motion.div>

            <motion.button
              type="button"
              className="btn-pink"
              onClick={handleOpen}
              style={{ marginTop: 34 }}
              whileTap={{ scale: 0.96 }}
            >
              <Sparkles size={18} />
              Tap to Break the Seal & Read
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="letter-paper"
            className="letter-paper"
            initial={{ opacity: 0, y: 42, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 18, position: 'relative', zIndex: 2, flexWrap: 'wrap' }}>
              <span className="font-hand" style={{ fontSize: '1.35rem', color: '#D98591', fontWeight: 700 }}>
                {letter.dateLabel}
              </span>
              <span style={{ fontSize: '1.4rem' }} aria-hidden="true">💌</span>
            </div>

            <div className="letter-body">
              {fullText.slice(0, typedLength)}
              {!isComplete && <span className="letter-caret" aria-hidden="true" />}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 26, position: 'relative', zIndex: 2 }}>
              {!isComplete && (
                <button
                  type="button"
                  className="btn-cream"
                  onClick={() => setTypedLength(fullText.length)}
                >
                  Reveal Full Letter
                </button>
              )}
              <button
                type="button"
                className="btn-pink"
                onClick={handleReplay}
              >
                <RotateCcw size={16} />
                Fold & Replay Envelope
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
