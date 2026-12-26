import React from 'react';
import { motion } from 'framer-motion';

export default function Polaroid({ memory, onOpen, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, rotate: memory.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: memory.rotation }}
      exit={{ opacity: 0, scale: 0.85 }}
      whileHover={{
        scale: 1.04,
        rotate: 0,
        y: -8,
        transition: { type: 'spring', stiffness: 280, damping: 18 },
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="polaroid-card"
      onClick={() => onOpen(memory)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(memory);
        }
      }}
      aria-label={`Open memory: ${memory.title}`}
    >
      <span className={`polaroid-tape polaroid-tape--${memory.tapeColor}`} aria-hidden="true" />
      <span className="polaroid-sticker" aria-hidden="true">
        {memory.sticker}
      </span>

      <div className="polaroid-photo-wrap">
        <img src={memory.image} alt={memory.title} loading="lazy" decoding="async" />
      </div>

      <div className="polaroid-caption-area">
        <div className="polaroid-date">{memory.date}</div>
        <h3 className="polaroid-title">{memory.title}</h3>
        <p className="polaroid-caption">{memory.caption}</p>
      </div>
    </motion.article>
  );
}
