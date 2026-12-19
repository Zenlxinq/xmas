import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import Polaroid from '../components/Polaroid.jsx';
import { MEMORIES, MEMORY_CATEGORIES } from '../data/memories.js';

export default function Memories() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedMemory, setSelectedMemory] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return MEMORIES;
    return MEMORIES.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  const currentIdx = selectedMemory
    ? filtered.findIndex((m) => m.id === selectedMemory.id)
    : -1;

  const goPrev = () => {
    if (currentIdx === -1) return;
    const prevIdx = (currentIdx - 1 + filtered.length) % filtered.length;
    setSelectedMemory(filtered[prevIdx]);
  };

  const goNext = () => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + 1) % filtered.length;
    setSelectedMemory(filtered[nextIdx]);
  };

  useEffect(() => {
    if (!selectedMemory) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedMemory(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedMemory, currentIdx, filtered]);

  return (
    <section id="memories" className="section-shell section-shell--wide">
      <div className="section-header">
        <div className="section-badge">
          <Camera size={14} /> Our Memories
        </div>
        <h2 className="section-title">Our Little Polaroid Scrapbook</h2>
        <p className="section-subtitle">
          Taped together with pink ribbons, sparkles, and handwritten notes. Tap any photo to take a closer look.
        </p>
        <div className="lace-divider" aria-hidden="true">
          <span>🎀</span>
        </div>
      </div>

      <div className="memories-board">
        {/* Category Filter Pills */}
        <div className="filter-pills" role="tablist" aria-label="Memory categories">
          {MEMORY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`filter-pill ${activeCategory === cat ? 'filter-pill--active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Polaroid Grid */}
        <motion.div layout className="polaroid-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((memory, idx) => (
              <Polaroid
                key={memory.id}
                memory={memory}
                index={idx}
                onOpen={setSelectedMemory}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedMemory.title}
          >
            <motion.div
              className="lightbox-card"
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedMemory(null)}
                aria-label="Close photo preview"
              >
                <X size={18} />
              </button>

              <div className="lightbox-photo">
                <img src={selectedMemory.image} alt={selectedMemory.title} />
              </div>

              <div>
                <div className="section-badge" style={{ marginBottom: 10 }}>
                  {selectedMemory.sticker} {selectedMemory.category}
                </div>
                <div className="polaroid-date" style={{ marginBottom: 6 }}>
                  {selectedMemory.date}
                </div>
                <h3 className="font-serif" style={{ fontSize: '1.7rem', color: '#5A3C48', margin: '0 0 12px', lineHeight: 1.2 }}>
                  {selectedMemory.title}
                </h3>
                <p className="font-hand" style={{ fontSize: '1.45rem', color: '#D98591', margin: '0 0 12px', lineHeight: 1.25 }}>
                  “{selectedMemory.caption}”
                </p>
                <p style={{ fontSize: '0.96rem', color: '#795663', margin: 0 }}>
                  {selectedMemory.note}
                </p>

                <div className="lightbox-nav">
                  <button type="button" className="btn-cream" onClick={goPrev}>
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#A17C8A' }}>
                    {currentIdx + 1} / {filtered.length}
                  </span>
                  <button type="button" className="btn-cream" onClick={goNext}>
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
