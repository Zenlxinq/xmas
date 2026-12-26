import React from 'react';
import { motion } from 'framer-motion';

export default function Snowman({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 150 185"
      className={`responsive-svg ${className}`}
      role="img"
      aria-label="Cute pink-scarf snowman waving"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Ground shadow */}
      <ellipse cx="75" cy="172" rx="44" ry="8" fill="rgba(185, 118, 141, 0.2)" />

      {/* Left stick arm */}
      <path d="M40,104 L18,86 M26,92 L18,98" stroke="#A67C76" strokeWidth="4.5" strokeLinecap="round" />

      {/* Right waving arm */}
      <motion.g
        style={{ transformOrigin: '108px 104px' }}
        animate={{ rotate: [0, -16, 0, -12, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M108,104 L132,78 M124,86 L136,88" stroke="#A67C76" strokeWidth="4.5" strokeLinecap="round" />
      </motion.g>

      {/* Bottom body */}
      <circle cx="75" cy="128" r="42" fill="#FFFCFA" stroke="#F4DFE6" strokeWidth="2.5" />
      {/* Heart buttons */}
      <circle cx="75" cy="116" r="4" fill="#D98591" />
      <circle cx="75" cy="132" r="4" fill="#E9A3BC" />
      <circle cx="75" cy="148" r="4" fill="#D98591" />

      {/* Head */}
      <circle cx="75" cy="68" r="30" fill="#FFFCFA" stroke="#F4DFE6" strokeWidth="2.5" />

      {/* Pink cozy earmuffs */}
      <path d="M46,66 C46,32 104,32 104,66" fill="none" stroke="#E9A3BC" strokeWidth="6" strokeLinecap="round" />
      <circle cx="46" cy="67" r="10" fill="#F4C6D8" stroke="#E9A3BC" strokeWidth="2" />
      <circle cx="104" cy="67" r="10" fill="#F4C6D8" stroke="#E9A3BC" strokeWidth="2" />

      {/* Rosy cheeks */}
      <ellipse cx="60" cy="73" rx="6" ry="3.8" fill="#F7C1D3" opacity="0.85" />
      <ellipse cx="90" cy="73" rx="6" ry="3.8" fill="#F7C1D3" opacity="0.85" />

      {/* Cute eyes */}
      <circle cx="65" cy="65" r="3.4" fill="#5A3C48" />
      <circle cx="85" cy="65" r="3.4" fill="#5A3C48" />
      <circle cx="66.2" cy="63.8" r="1.2" fill="#FFFFFF" />
      <circle cx="86.2" cy="63.8" r="1.2" fill="#FFFFFF" />

      {/* Tiny carrot nose */}
      <path d="M75,69 L88,73 L75,77 Z" fill="#F4A57E" />

      {/* Sweet smile */}
      <path d="M68,80 Q75,86 82,80" fill="none" stroke="#5A3C48" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pink knitted scarf */}
      <path d="M48,91 Q75,103 102,91 C106,96 105,104 99,106 Q75,114 51,106 C45,104 44,96 48,91 Z" fill="#E9A3BC" />
      <path d="M84,102 L94,132 C95,135 83,138 80,134 L73,106 Z" fill="#D98591" />
      {/* Scarf stripes */}
      <path d="M77,114 L88,112 M80,124 L91,122" stroke="#FFF0E2" strokeWidth="2.5" strokeLinecap="round" />

      {/* Mini golden heart beside hand */}
      <motion.text
        x="124"
        y="62"
        fontSize="16"
        fill="#E9A3BC"
        animate={{ opacity: [0.4, 1, 0.4], y: [62, 54, 62] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        ♡
      </motion.text>
    </motion.svg>
  );
}
