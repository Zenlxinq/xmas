import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Room', icon: '🏠' },
  { id: 'memories', label: 'Memories', icon: '📸' },
  { id: 'letter', label: 'Letter', icon: '💌' },
  { id: 'surprise', label: 'Gifts', icon: '🎁' },
  { id: 'game', label: 'Quiz', icon: '🎮' },
  { id: 'countdown', label: 'Xmas', icon: '⏳' },
  { id: 'secret', label: 'Secret', icon: '🔐' },
];

export default function Navbar({ activeSection, onNavigate }) {
  const navRef = useRef(null);
  const pillRefs = useRef({});

  // Gently scroll active pill into horizontal view inside navbar without moving page vertically
  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRefs.current[activeSection];
    if (!nav || !pill || nav.scrollWidth <= nav.clientWidth) return;

    const targetLeft = pill.offsetLeft - (nav.clientWidth - pill.offsetWidth) / 2;
    try {
      nav.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    } catch {
      nav.scrollLeft = Math.max(0, targetLeft);
    }
  }, [activeSection]);

  return (
    <motion.div
      className="navbar-wrap"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav ref={navRef} className="navbar" aria-label="Christmas Wonderland navigation">
        <button
          type="button"
          className="nav-brand"
          onClick={() => onNavigate('home')}
        >
          🎀 Xmas Gift
        </button>

        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                pillRefs.current[item.id] = el;
              }}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`nav-pill ${isActive ? 'nav-pill--active' : ''}`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  className="nav-pill-bg"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                />
              )}
              <span aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </motion.div>
  );
}
