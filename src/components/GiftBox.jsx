import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import HeartBurst from './HeartBurst.jsx';

/**
 * Reusable 3D-style animated gift box.
 * Stages: 'idle' -> 'shaking' -> 'untying' -> 'open'
 */
export default function GiftBox({
  size = 156,
  boxColor = '#F4C6D8',
  boxShade = '#E9A3BC',
  ribbonColor = '#D98591',
  isOpen = false,
  triggerOpenKey = 0,
  onStartOpen,
  onOpenComplete,
  onClick,
  ariaLabel = 'Open gift box',
  floating = true,
  replayKey = 0,
}) {
  const [stage, setStage] = useState(isOpen ? 'open' : 'idle');
  const [burstKey, setBurstKey] = useState(0);
  const stageRef = useRef(stage);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    clearTimers();
    const nextStage = isOpen ? 'open' : 'idle';
    stageRef.current = nextStage;
    setStage(nextStage);
  }, [isOpen, replayKey, clearTimers]);

  const runOpenSequence = useCallback(() => {
    const current = stageRef.current;
    if (current === 'shaking' || current === 'untying') return;
    if (current === 'open') {
      onClick?.();
      return;
    }

    onStartOpen?.();
    clearTimers();
    stageRef.current = 'shaking';
    setStage('shaking');

    const t1 = setTimeout(() => {
      stageRef.current = 'untying';
      setStage('untying');
    }, 380);

    const t2 = setTimeout(() => {
      stageRef.current = 'open';
      setStage('open');
      setBurstKey((k) => k + 1);
      onClick?.();
      onOpenComplete?.();
    }, 760);

    timersRef.current = [t1, t2];
  }, [clearTimers, onClick, onOpenComplete, onStartOpen]);

  useEffect(() => {
    if (triggerOpenKey > 0) {
      runOpenSequence();
    }
  }, [triggerOpenKey, runOpenSequence]);

  const isLidOpen = stage === 'open';
  const isUntying = stage === 'untying' || stage === 'open';

  return (
    <motion.button
      type="button"
      className="gift-box-btn"
      onClick={runOpenSequence}
      aria-label={ariaLabel}
      aria-busy={stage === 'shaking' || stage === 'untying'}
      style={{ width: `min(${size}px, 100%)`, aspectRatio: '180 / 185' }}
      animate={
        stage === 'shaking'
          ? { rotate: [0, -7, 7, -6, 6, -3, 3, 0], scale: [1, 1.06, 0.96, 1.07, 1] }
          : floating && stage === 'idle'
          ? { y: [0, -8, 0] }
          : { y: 0, rotate: 0, scale: 1 }
      }
      whileHover={stage === 'idle' ? { y: -12, scale: 1.05 } : undefined}
      whileTap={{ scale: 0.96 }}
      transition={
        stage === 'shaking'
          ? { duration: 0.42, ease: 'easeInOut' }
          : floating && stage === 'idle'
          ? { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.25 }
      }
    >
      <HeartBurst active={stage === 'open'} burstKey={burstKey} />

      <svg
        viewBox="0 0 180 185"
        width="100%"
        height="100%"
        style={{ overflow: 'visible', display: 'block' }}
      >
        {/* Ground shadow */}
        <ellipse cx="90" cy="166" rx="64" ry="11" fill="rgba(165, 102, 125, 0.22)" />

        {/* Inside glow when open */}
        {isLidOpen && (
          <motion.ellipse
            cx="90"
            cy="78"
            rx="54"
            ry="22"
            fill="#FFF7D6"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.95, 0.72], scale: [0.4, 1.25, 1] }}
            transition={{ duration: 0.6 }}
          />
        )}

        {/* Base Box Front & Side (3D perspective feel) */}
        <rect x="28" y="76" width="124" height="88" rx="14" fill={boxColor} />
        {/* Right subtle bevel shade */}
        <path
          d="M126,76 H138 A14,14 0 0 1 152,90 V150 A14,14 0 0 1 138,164 H126 Z"
          fill={boxShade}
          opacity="0.55"
        />
        {/* Bottom rim shadow */}
        <path
          d="M28,144 H152 V150 A14,14 0 0 1 138,164 H42 A14,14 0 0 1 28,150 Z"
          fill={boxShade}
          opacity="0.35"
        />

        {/* Inside dark hollow top (revealed when lid opens) */}
        {isLidOpen && (
          <ellipse cx="90" cy="80" rx="52" ry="11" fill="rgba(145, 86, 105, 0.28)" />
        )}

        {/* Vertical Ribbon */}
        <rect x="78" y="76" width="24" height="88" fill={ribbonColor} />
        <rect x="83" y="76" width="4" height="88" fill="rgba(255,255,255,0.28)" />

        {/* Horizontal Ribbon */}
        <motion.rect
          x="28"
          y="112"
          width="124"
          height="18"
          fill={ribbonColor}
          animate={isUntying ? { scaleX: 0.2, opacity: 0 } : { scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.36 }}
          style={{ transformOrigin: '90px 121px' }}
        />

        {/* Lid + Bow Assembly */}
        <motion.g
          animate={
            isLidOpen
              ? { y: -64, x: -24, rotate: -24, opacity: 0.92 }
              : stage === 'untying'
              ? { y: -14, rotate: -3 }
              : { y: 0, x: 0, rotate: 0, opacity: 1 }
          }
          transition={{ type: 'spring', stiffness: 160, damping: 14 }}
          style={{ transformOrigin: '90px 68px' }}
        >
          {/* Lid box */}
          <rect
            x="19"
            y="50"
            width="142"
            height="34"
            rx="11"
            fill={boxColor}
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="2"
          />
          <rect x="19" y="72" width="142" height="12" rx="6" fill={boxShade} opacity="0.45" />
          {/* Lid ribbon band */}
          <rect x="78" y="50" width="24" height="34" fill={ribbonColor} />
          <rect x="83" y="50" width="4" height="34" fill="rgba(255,255,255,0.3)" />

          {/* Big Cute Bow */}
          <motion.g
            animate={
              isUntying
                ? { scale: [1, 1.25, 0.3], y: -22, opacity: 0 }
                : { scale: 1, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.38, ease: 'easeInOut' }}
            style={{ transformOrigin: '90px 48px' }}
          >
            {/* Left loop */}
            <path
              d="M90,48 C68,14 34,20 42,46 C46,56 72,54 90,48 Z"
              fill={ribbonColor}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2"
            />
            {/* Right loop */}
            <path
              d="M90,48 C112,14 146,20 138,46 C134,56 108,54 90,48 Z"
              fill={ribbonColor}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2"
            />
            {/* Inner loop folds */}
            <path d="M56,42 C64,34 76,39 83,46" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M124,42 C116,34 104,39 97,46" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" />
            {/* Ribbon knot */}
            <rect x="78" y="38" width="24" height="18" rx="9" fill={ribbonColor} stroke="rgba(255,255,255,0.75)" strokeWidth="2" />
          </motion.g>
        </motion.g>

        {/* Subtle shine sparkles on box */}
        <text x="40" y="102" fontSize="14" fill="rgba(255,255,255,0.85)">✦</text>
        <text x="130" y="146" fontSize="12" fill="rgba(255,255,255,0.75)">✧</text>
      </svg>
    </motion.button>
  );
}
