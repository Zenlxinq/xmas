import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const SYMBOLS = ['✦', '♡', '✧', '⋆'];
const COLORS = ['#E9A3BC', '#F4C6D8', '#D98591', '#F5C77E'];

export default function CursorSparkles() {
  const prefersReduced = useReducedMotion();
  const [particles, setParticles] = useState([]);
  const lastTimeRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    if (prefersReduced) return;

    const addParticle = (x, y, burst = false) => {
      const count = burst ? 6 : 1;
      const now = Date.now();
      const created = Array.from({ length: count }, (_, idx) => {
        const angle = (Math.PI * 2 * idx) / count + Math.random() * 0.5;
        const dist = burst ? 26 + Math.random() * 28 : 8 + Math.random() * 14;
        return {
          id: ++idRef.current,
          x,
          y,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - (burst ? 18 : 14),
          symbol: burst
            ? idx % 2 === 0
              ? '♡'
              : '✦'
            : SYMBOLS[idRef.current % SYMBOLS.length],
          color: COLORS[idRef.current % COLORS.length],
          size: burst ? 13 + Math.random() * 8 : 10 + Math.random() * 6,
          createdAt: now,
        };
      });

      setParticles((prev) => [...prev.slice(-24), ...created]);
    };

    const handleMove = (e) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastTimeRef.current < 85) return;
      lastTimeRef.current = now;
      addParticle(e.clientX, e.clientY, false);
    };

    const handleClick = (e) => {
      addParticle(e.clientX, e.clientY, true);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('click', handleClick);

    const cleaner = setInterval(() => {
      const cutoff = Date.now() - 900;
      setParticles((prev) => prev.filter((p) => p.createdAt > cutoff));
    }, 350);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('click', handleClick);
      clearInterval(cleaner);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div className="cursor-layer" aria-hidden="true">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.95, scale: 0.5, x: p.x, y: p.y }}
            animate={{
              opacity: 0,
              scale: 1.15,
              x: p.x + p.dx,
              y: p.y + p.dy,
              rotate: p.dx * 1.4,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.72, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              marginLeft: -p.size / 2,
              marginTop: -p.size / 2,
              fontSize: `${p.size}px`,
              color: p.color,
              lineHeight: 1,
              textShadow: '0 0 8px rgba(255, 255, 255, 0.9)',
              pointerEvents: 'none',
            }}
          >
            {p.symbol}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
