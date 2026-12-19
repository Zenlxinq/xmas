import React from 'react';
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
  return (
    <motion.div
      className="navbar-wrap"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="navbar" aria-label="Christmas Wonderland navigation">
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
              type="button"
              onClick={() => onNavigate(item.id)}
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
