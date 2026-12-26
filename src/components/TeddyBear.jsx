import React from 'react';
import { motion } from 'framer-motion';

export default function TeddyBear({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 130 150"
      className={`responsive-svg ${className}`}
      role="img"
      aria-label="Cute teddy bear wearing a Santa hat"
      animate={{ rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '65px 140px' }}
    >
      {/* Shadow */}
      <ellipse cx="65" cy="140" rx="38" ry="8" fill="rgba(145, 92, 111, 0.22)" />

      {/* Ears */}
      <circle cx="40" cy="48" r="13" fill="#D6A98D" />
      <circle cx="40" cy="48" r="7.5" fill="#F4C6D8" />
      <circle cx="90" cy="48" r="13" fill="#D6A98D" />
      <circle cx="90" cy="48" r="7.5" fill="#F4C6D8" />

      {/* Body */}
      <ellipse cx="65" cy="108" rx="32" ry="30" fill="#D6A98D" />
      <ellipse cx="65" cy="110" rx="20" ry="19" fill="#F5DFCF" />

      {/* Feet */}
      <circle cx="40" cy="128" r="13" fill="#C9987B" />
      <circle cx="40" cy="129" r="7" fill="#F4C6D8" />
      <circle cx="90" cy="128" r="13" fill="#C9987B" />
      <circle cx="90" cy="129" r="7" fill="#F4C6D8" />

      {/* Arms */}
      <ellipse cx="34" cy="102" rx="11" ry="16" transform="rotate(24 34 102)" fill="#D6A98D" />
      <ellipse cx="96" cy="102" rx="11" ry="16" transform="rotate(-24 96 102)" fill="#D6A98D" />

      {/* Heart held by teddy */}
      <path
        d="M65,120 C50,110 47,96 57,94 C62,93 65,98 65,98 C65,98 68,93 73,94 C83,96 80,110 65,120 Z"
        fill="#E98CA0"
      />
      <circle cx="57" cy="99" r="2.2" fill="rgba(255,255,255,0.65)" />

      {/* Head */}
      <circle cx="65" cy="64" r="28" fill="#D6A98D" />
      <ellipse cx="65" cy="72" rx="13" ry="10" fill="#F5DFCF" />

      {/* Eyes & blush */}
      <circle cx="55" cy="60" r="3.2" fill="#4E3538" />
      <circle cx="75" cy="60" r="3.2" fill="#4E3538" />
      <circle cx="56" cy="59" r="1.1" fill="#fff" />
      <circle cx="76" cy="59" r="1.1" fill="#fff" />
      <ellipse cx="48" cy="67" rx="5.5" ry="3.2" fill="#F4B2C7" opacity="0.7" />
      <ellipse cx="82" cy="67" rx="5.5" ry="3.2" fill="#F4B2C7" opacity="0.7" />

      {/* Nose & smile */}
      <ellipse cx="65" cy="69" rx="4.2" ry="3" fill="#5A3C48" />
      <path d="M65,72 L65,76 M60,76 Q65,80 70,76" fill="none" stroke="#5A3C48" strokeWidth="1.8" strokeLinecap="round" />

      {/* Cute soft-red Santa hat */}
      <path d="M40,48 C48,14 82,12 96,42 L40,48 Z" fill="#D98591" />
      <rect x="35" y="40" width="60" height="12" rx="6" fill="#FFFCFA" />
      <circle cx="96" cy="36" r="8" fill="#FFFCFA" />
    </motion.svg>
  );
}
