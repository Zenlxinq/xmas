import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import FairyLights from '../components/FairyLights.jsx';
import ChristmasTree from '../components/ChristmasTree.jsx';

export default function FinalMessage({ finalMessage, onScrollTop }) {
  return (
    <footer className="final-section">
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
        <FairyLights />
      </div>

      <div className="final-inner">
        <motion.div
          className="final-tree-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <ChristmasTree showPresents glowing />
        </motion.div>

        {finalMessage.lines.map((line, i) => {
          const isHero = i === finalMessage.lines.length - 1;
          return (
            <motion.p
              key={i}
              className={`final-line ${isHero ? 'final-line--hero' : ''}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.14 }}
            >
              {line}
            </motion.p>
          );
        })}

        <motion.div
          className="final-heart-wrap"
          animate={{ scale: [1, 1.18, 1, 1.12, 1] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Heart size={42} fill="#FFD6E4" color="#FFFCFA" />
        </motion.div>

        <p className="final-footer-note">{finalMessage.footerNote}</p>

        <div style={{ marginTop: 28 }}>
          <button type="button" className="btn-cream" onClick={onScrollTop}>
            <ArrowUp size={15} />
            Back to Our Cozy Room
          </button>
        </div>
      </div>
    </footer>
  );
}
