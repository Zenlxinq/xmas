import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import FairyLights from '../components/FairyLights.jsx';
import ChristmasTree from '../components/ChristmasTree.jsx';
import TeddyBear from '../components/TeddyBear.jsx';

const ROOM_CARDS = [
  {
    id: 'memories',
    icon: '📸',
    title: 'Our Memories',
    desc: 'A Polaroid scrapbook filled with warm moments & sweet captions.',
    cta: 'Open scrapbook',
  },
  {
    id: 'letter',
    icon: '💌',
    title: 'Love Letter',
    desc: 'Break the heart wax seal and watch my letter unfold for you.',
    cta: 'Read letter',
  },
  {
    id: 'surprise',
    icon: '🎁',
    title: 'Christmas Surprise',
    desc: 'Three glowing gift boxes tied in ribbons waiting to be untied.',
    cta: 'Unwrap gifts',
  },
  {
    id: 'game',
    icon: '🎮',
    title: 'Little Love Game',
    desc: 'A cute five-question romantic quiz just for the two of us.',
    cta: 'Play quiz',
  },
  {
    id: 'secret',
    icon: '🔐',
    title: 'Secret Message',
    desc: 'A locked envelope hiding one final whispered Christmas note.',
    cta: 'Unlock secret',
  },
];

const WINDOW_FLAKES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  size: 4 + (i % 4) * 1.5,
  delay: `${(i * 0.42).toFixed(2)}s`,
  duration: `${(3.8 + (i % 4) * 0.85).toFixed(2)}s`,
}));

export default function Home({ config, onNavigate }) {
  return (
    <section id="home" className="section-shell section-shell--wide home-section">
      {/* Cozy Magical Christmas Room */}
      <motion.div
        className="room-scene"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="room-wallpaper" aria-hidden="true" />
        <div className="room-baseboard" aria-hidden="true" />
        <div className="room-top-lights">
          <FairyLights />
        </div>

        <div className="room-layout">
          {/* Snowy Window */}
          <div className="room-window-column">
            <div className="snowy-window" role="img" aria-label="Snowy night outside arched window">
              <div className="window-moon" />
              {WINDOW_FLAKES.map((f) => (
                <span
                  key={f.id}
                  className="window-flake"
                  style={{
                    left: f.left,
                    width: f.size,
                    height: f.size,
                    animationDelay: f.delay,
                    animationDuration: f.duration,
                  }}
                />
              ))}
              <div className="window-hill" />
              <div className="window-pane-v" />
              <div className="window-pane-h" />
            </div>
            <span className="font-hand" style={{ fontSize: '1.35rem', color: '#795663' }}>
              Soft snow falling outside ❄️
            </span>
          </div>

          {/* Animated Fireplace & Stockings & Candles */}
          <div className="room-fireplace-column">
            <div className="fireplace">
              <div className="fireplace-mantel">
                <div className="mantel-candle">
                  <span className="candle-flame" />
                </div>
                <div className="mantel-candle mantel-candle--short">
                  <span className="candle-flame" style={{ animationDelay: '0.4s' }} />
                </div>
                <span style={{ fontSize: '1.2rem', marginBottom: 14 }} aria-hidden="true">🎀</span>
                <div className="mantel-candle mantel-candle--short">
                  <span className="candle-flame" style={{ animationDelay: '0.2s' }} />
                </div>
                <div className="mantel-candle">
                  <span className="candle-flame" style={{ animationDelay: '0.6s' }} />
                </div>
              </div>

              <div className="fireplace-body">
                {/* Hanging Christmas stockings */}
                <div className="fireplace-garland" aria-hidden="true">
                  {['#D98591', '#F4C6D8', '#E9A3BC'].map((color, idx) => (
                    <svg
                      key={idx}
                      viewBox="0 0 36 52"
                      className="stocking"
                      style={{ animationDelay: `${idx * 0.6}s` }}
                    >
                      <rect x="10" y="2" width="18" height="9" rx="4" fill="#FFFCFA" />
                      <path
                        d="M12,10 L26,10 L26,34 C26,42 18,46 10,44 C4,43 2,36 7,32 L12,30 Z"
                        fill={color}
                      />
                    </svg>
                  ))}
                </div>

                <div className="fireplace-hearth">
                  <div className="hearth-glow" />
                  <div className="hearth-flames">
                    <span className="hearth-flame hearth-flame--side" />
                    <span className="hearth-flame hearth-flame--center" />
                    <span className="hearth-flame hearth-flame--side" style={{ animationDelay: '0.35s' }} />
                  </div>
                  <div className="hearth-logs">
                    <span className="hearth-log" />
                    <span className="hearth-log" />
                  </div>
                </div>
              </div>
              <div className="fireplace-base" />
            </div>
          </div>

          {/* Decorated Tree & Teddy Bear */}
          <div className="room-tree-column">
            <div className="room-tree-wrap">
              <ChristmasTree showPresents glowing />
            </div>
            <div className="room-teddy-wrap">
              <TeddyBear />
            </div>
          </div>
        </div>

        {/* Personalized welcome message banner */}
        <div className="room-welcome-banner">
          <div className="section-badge" style={{ marginBottom: 10 }}>
            <Sparkles size={14} />
            {config.homeBadge}
          </div>
          <h2 className="section-title" style={{ marginBottom: 10 }}>
            {config.homeTitle}
          </h2>
          <p className="section-subtitle" style={{ maxWidth: 600, margin: '0 auto' }}>
            {config.homeMessage}
          </p>
        </div>
      </motion.div>

      {/* Interactive Navigation Cards */}
      <div className="nav-cards-grid">
        {ROOM_CARDS.map((card, i) => (
          <motion.button
            key={card.id}
            type="button"
            className="nav-card"
            onClick={() => onNavigate(card.id)}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
          >
            <div className="nav-card-icon" aria-hidden="true">
              {card.icon}
            </div>
            <h3 className="nav-card-title">{card.title}</h3>
            <p className="nav-card-desc">{card.desc}</p>
            <span className="nav-card-cta">
              {card.cta} <ArrowRight size={13} />
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
