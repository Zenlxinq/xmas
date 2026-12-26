import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, RotateCcw, ArrowRight, Heart } from 'lucide-react';
import { QUIZ_QUESTIONS, QUIZ_FINAL_MESSAGE } from '../data/questions.js';
import HeartBurst from '../components/HeartBurst.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function MiniGame() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const current = QUIZ_QUESTIONS[step];
  const progressPct = finished ? 100 : ((step + (selected !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  const handleChoose = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
      setBurstKey((k) => k + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
      setBurstKey((k) => k + 1);
    } else {
      setStep((s) => s + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="game" className="section-shell">
      <div className="section-header">
        <div className="section-badge">
          <Gamepad2 size={14} /> Little Love Game
        </div>
        <h2 className="section-title">How Well Do You Know Us?</h2>
        <p className="section-subtitle">
          Five tiny romantic questions. Zero stress, maximum smiles, and bonus hugs guaranteed.
        </p>
        <div className="lace-divider" aria-hidden="true">
          <span>💕</span>
        </div>
      </div>

      <div className="quiz-card" style={{ position: 'relative' }}>
        <HeartBurst active={selected === current?.correctIndex || finished} burstKey={burstKey} />

        <div className="quiz-progress-row">
          <span>
            {finished ? 'Quiz Complete!' : `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`}
          </span>
          <span>Score: {score} ♡</span>
        </div>
        <div className="quiz-progress-track">
          <motion.div
            className="quiz-progress-fill"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="quiz-question">{current.question}</h3>

              <div className="quiz-options">
                {current.options.map((opt, idx) => {
                  const isChosen = selected === idx;
                  const isCorrect = idx === current.correctIndex;
                  let stateClass = '';
                  if (selected !== null) {
                    if (isCorrect) stateClass = 'quiz-option--correct';
                    else if (isChosen) stateClass = 'quiz-option--wrong';
                  }

                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      disabled={selected !== null}
                      onClick={() => handleChoose(idx)}
                      className={`quiz-option ${stateClass}`}
                      whileTap={selected === null ? { scale: 0.97 } : undefined}
                    >
                      <span className="quiz-option-letter">{LETTERS[idx]}</span>
                      <span>{opt}</span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {selected !== null && (
                  <motion.div
                    className="quiz-feedback"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <p style={{ margin: '0 0 14px' }}>
                      {selected === current.correctIndex ? current.correctNote : current.wrongNote}
                    </p>
                    <button type="button" className="btn-pink" onClick={handleNext}>
                      {step + 1 >= QUIZ_QUESTIONS.length ? 'See My Love Score' : 'Next Question'}
                      <ArrowRight size={16} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="quiz-result"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, type: 'spring' }}
              style={{ textAlign: 'center', padding: '14px 6px' }}
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F8DCE8, #FFF0E2)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D98591',
                  boxShadow: '0 10px 24px -10px rgba(217, 133, 145, 0.55)',
                }}
              >
                <Heart size={36} fill="currentColor" />
              </motion.div>

              <h3 className="font-serif" style={{ fontSize: '2.1rem', color: '#5A3C48', margin: '0 0 8px' }}>
                You scored {score} / {QUIZ_QUESTIONS.length} !
              </h3>

              <p
                className="font-hand"
                style={{
                  fontSize: '1.75rem',
                  color: '#D98591',
                  maxWidth: 500,
                  margin: '12px auto 26px',
                  lineHeight: 1.25,
                }}
              >
                “{QUIZ_FINAL_MESSAGE}”
              </p>

              <button type="button" className="btn-pink" onClick={handleRestart}>
                <RotateCcw size={16} />
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
