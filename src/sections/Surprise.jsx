import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, RotateCcw, X, Sparkles, Check } from 'lucide-react';
import GiftBox from '../components/GiftBox.jsx';
import { SURPRISE_GIFTS } from '../data/gifts.js';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js';

export default function Surprise() {
  const [openedIds, setOpenedIds] = useState([]);
  const [activeGift, setActiveGift] = useState(null);
  const [replayKey, setReplayKey] = useState(0);

  useBodyScrollLock(Boolean(activeGift));

  useEffect(() => {
    if (!activeGift) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveGift(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeGift]);

  const handleGiftOpen = (gift) => {
    setOpenedIds((prev) => (prev.includes(gift.id) ? prev : [...prev, gift.id]));
    setActiveGift(gift);
  };

  const handleReplayAll = () => {
    setActiveGift(null);
    setOpenedIds([]);
    setReplayKey((k) => k + 1);
  };

  return (
    <section id="surprise" className="section-shell">
      <div className="section-header">
        <div className="section-badge">
          <Gift size={14} /> Christmas Surprise
        </div>
        <h2 className="section-title">Three Little Gifts Under the Tree</h2>
        <p className="section-subtitle">
          Hover to watch them float, then tap each gift box to untie the ribbon and uncover what is inside.
        </p>
        <div className="lace-divider" aria-hidden="true">
          <span>🎁</span>
        </div>
      </div>

      <div className="gifts-grid">
        {SURPRISE_GIFTS.map((gift, idx) => {
          const isOpened = openedIds.includes(gift.id);
          return (
            <motion.div
              key={gift.id}
              className="gift-slot"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <span className="gift-slot-badge">
                {isOpened ? <Check size={12} /> : <Sparkles size={12} />}
                {gift.label} · {gift.number}
              </span>

              <GiftBox
                size={164}
                boxColor={gift.boxColor}
                boxShade={gift.boxShade}
                ribbonColor={gift.ribbonColor}
                isOpen={isOpened}
                replayKey={replayKey}
                onClick={() => handleGiftOpen(gift)}
                ariaLabel={`Open ${gift.label}: ${gift.tagline}`}
              />

              <h3 className="font-serif" style={{ fontSize: '1.25rem', color: '#5A3C48', margin: '10px 0 4px' }}>
                {gift.tagline}
              </h3>
              <span style={{ fontSize: '0.84rem', color: '#A17C8A', fontWeight: 600 }}>
                {isOpened ? 'Opened! Tap again to view ♡' : 'Tap to shake & untie'}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: 28 }}>
        <button type="button" className="btn-cream" onClick={handleReplayAll}>
          <RotateCcw size={15} />
          Wrap & Replay Gift Animations
        </button>
      </div>

      {/* Reveal Popup Modal */}
      <AnimatePresence>
        {activeGift && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGift(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeGift.title}
          >
            <motion.div
              className="gift-modal-card"
              initial={{ scale: 0.78, y: 36, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.86, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveGift(null)}
                aria-label="Close surprise popup"
              >
                <X size={18} />
              </button>

              <div style={{ fontSize: '2.5rem', marginBottom: 8 }} aria-hidden="true">
                {activeGift.emoji}
              </div>
              <div className="section-badge" style={{ marginBottom: 10 }}>
                {activeGift.label} Unveiled
              </div>
              <h3 className="font-serif" style={{ fontSize: '1.75rem', color: '#5A3C48', margin: '0 0 14px' }}>
                {activeGift.title}
              </h3>

              {activeGift.type === 'message' && (
                <>
                  <p style={{ fontSize: '1rem', color: '#795663', lineHeight: 1.75, margin: '0 0 16px' }}>
                    {activeGift.message}
                  </p>
                  <div
                    className="font-hand"
                    style={{
                      fontSize: '1.5rem',
                      color: '#D98591',
                      background: '#FFF0E2',
                      padding: '14px 18px',
                      borderRadius: 20,
                      border: '1.5px dashed #E9A3BC',
                    }}
                  >
                    {activeGift.highlight}
                  </div>
                </>
              )}

              {activeGift.type === 'photo' && (
                <>
                  <div
                    style={{
                      background: '#FFFCFA',
                      padding: '12px 12px 18px',
                      borderRadius: 12,
                      boxShadow: '0 14px 28px -12px rgba(121, 86, 99, 0.35)',
                      margin: '0 auto 16px',
                      maxWidth: 320,
                      transform: 'rotate(-1.5deg)',
                    }}
                  >
                    <img
                      src={activeGift.image}
                      alt={activeGift.title}
                      decoding="async"
                      style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: 6 }}
                    />
                    <p className="font-hand" style={{ fontSize: '1.35rem', color: '#5A3C48', margin: '10px 0 0' }}>
                      {activeGift.caption}
                    </p>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: '#A17C8A', margin: 0 }}>
                    {activeGift.message}
                  </p>
                </>
              )}

              {activeGift.type === 'big-surprise' && (
                <>
                  <p style={{ fontSize: '0.96rem', color: '#795663', margin: '0 0 8px' }}>
                    {activeGift.message}
                  </p>
                  <div className="golden-voucher">
                    <div className="font-serif" style={{ fontSize: '1.22rem', fontWeight: 700, color: '#5A3C48', marginBottom: 8 }}>
                      ✨ {activeGift.couponTitle}
                    </div>
                    <ul style={{ margin: '0 0 6px', paddingLeft: 20, color: '#795663', fontSize: '0.92rem' }}>
                      {activeGift.couponPerks.map((perk, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                          {perk}
                        </li>
                      ))}
                    </ul>
                    <span className="golden-voucher-code">CODE: {activeGift.couponCode}</span>
                  </div>
                </>
              )}

              <button
                type="button"
                className="btn-pink"
                onClick={() => setActiveGift(null)}
                style={{ marginTop: 18 }}
              >
                Keep This Close ♡
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
