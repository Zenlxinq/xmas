import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BURST_PARTICLES = Array.from({ length: 20 }, (_, i) => {
  const angle = (Math.PI * 2 * i) / 20 + (i % 2 === 0 ? 0.1 : -0.08);
  const distance = 70 + (i % 4) * 32;
  const symbols = ['♡', '✦', '✨', '♥', '⋆'];
  const colors = ['#E9A3BC', '#D98591', '#F5C77E', '#F4C6D8', '#FFF0E2'];
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 42,
    rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 14),
    size: 14 + (i % 4) * 5,
    symbol: symbols[i % symbols.length],
    color: colors[i % colors.length],
    delay: (i % 5) * 0.03,
  };
});

export default function HeartBurst({ active, burstKey = 0 }) {
  return (
    <div className="burst-origin" aria-hidden="true">
      <AnimatePresence>
        {active &&
          BURST_PARTICLES.map((p) => (
            <motion.span
              key={`${burstKey}-${p.id}`}
              initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: [0.2, 1.3, 0.9],
                opacity: [1, 1, 0],
                rotate: p.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                fontSize: `${p.size}px`,
                color: p.color,
                marginLeft: -p.size / 2,
                marginTop: -p.size / 2,
                textShadow: '0 0 10px rgba(255, 255, 255, 0.95)',
              }}
            >
              {p.symbol}
            </motion.span>
          ))}
      </AnimatePresence>
    </div>
  );
}
