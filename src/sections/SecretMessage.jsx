import React, { useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { Lock, Unlock, HelpCircle, Heart } from 'lucide-react';
import HeartBurst from '../components/HeartBurst.jsx';

export default function SecretMessage({ secret }) {
  const [guess, setGuess] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [burstKey, setBurstKey] = useState(0);
  const cardControls = useAnimationControls();

  const triggerShake = () => {
    cardControls.start({
      x: [0, -10, 10, -8, 8, -4, 4, 0],
      transition: { duration: 0.42 },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = guess.trim().toLowerCase();
    const expected = secret.password.trim().toLowerCase();

    if (!cleaned) {
      setErrorMsg('Type the tiny secret word first! ♡');
      triggerShake();
      return;
    }

    if (cleaned === expected) {
      setErrorMsg('');
      setUnlocked(true);
      setBurstKey((k) => k + 1);
    } else {
      setErrorMsg('Not quite that word, cutie! Tap the hint below if you need a clue. 🎀');
      triggerShake();
    }
  };

  return (
    <section id="secret" className="section-shell">
      <div className="section-header">
        <div className="section-badge">
          {unlocked ? <Unlock size={14} /> : <Lock size={14} />} Secret Message
        </div>
        <h2 className="section-title">{secret.lockedTitle}</h2>
        <p className="section-subtitle">{secret.lockedSubtitle}</p>
        <div className="lace-divider" aria-hidden="true">
          <span>🔐</span>
        </div>
      </div>

      <motion.div className="secret-card" animate={cardControls}>
        <HeartBurst active={unlocked} burstKey={burstKey} />

        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.div
              key="locked-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -12 }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: '50%',
                  margin: '0 auto 16px',
                  background: 'linear-gradient(135deg, #FFF0E2, #F4C6D8)',
                  border: '3px solid #FFFCFA',
                  boxShadow: '0 12px 26px -10px rgba(217, 133, 145, 0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D98591',
                }}
              >
                <Lock size={34} />
              </motion.div>

              <div className="font-hand" style={{ fontSize: '1.6rem', color: '#5A3C48' }}>
                A locked pink envelope just for you
              </div>

              <form onSubmit={handleSubmit} className="secret-form" noValidate>
                <input
                  type="text"
                  value={guess}
                  onChange={(e) => {
                    setGuess(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter secret word..."
                  className="secret-input"
                  aria-label="Secret password"
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                />
                <button type="submit" className="btn-pink" style={{ padding: '12px 24px' }}>
                  <Unlock size={16} /> Unlock
                </button>
              </form>

              {errorMsg && (
                <p
                  role="alert"
                  style={{ color: '#C05A6B', fontSize: '0.88rem', fontWeight: 700, margin: '8px 0 0' }}
                >
                  {errorMsg}
                </p>
              )}

              <div style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="btn-cream"
                  onClick={() => setShowHint((s) => !s)}
                >
                  <HelpCircle size={15} />
                  {showHint ? 'Hide Hint' : 'Need a Tiny Hint?'}
                </button>
              </div>

              <AnimatePresence>
                {showHint && (
                  <motion.div
                    className="secret-hint-box"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {secret.hint}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="unlocked-state"
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: '50%',
                  margin: '0 auto 14px',
                  background: 'linear-gradient(135deg, #F4C6D8, #D98591)',
                  color: '#FFFCFA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 14px 28px -10px rgba(217, 133, 145, 0.7)',
                }}
              >
                <Heart size={34} fill="currentColor" />
              </motion.div>

              <h3 className="font-serif" style={{ fontSize: '1.85rem', color: '#5A3C48', margin: '0 0 14px' }}>
                {secret.unlockedTitle}
              </h3>

              <p style={{ fontSize: '1.02rem', color: '#795663', lineHeight: 1.8, margin: '0 0 16px' }}>
                {secret.unlockedMessage}
              </p>

              <div
                className="font-hand"
                style={{
                  fontSize: '1.45rem',
                  color: '#5A3C48',
                  padding: '14px 18px',
                  borderRadius: 20,
                  background: '#FFF0E2',
                  border: '1.5px dashed #E9A3BC',
                  marginBottom: 18,
                }}
              >
                {secret.unlockedPromise}
              </div>

              <div className="font-hand" style={{ fontSize: '1.65rem', color: '#D98591', fontWeight: 700 }}>
                {secret.unlockedSignature}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
