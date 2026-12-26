import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import FairyLights from '../components/FairyLights.jsx';
import ChristmasTree from '../components/ChristmasTree.jsx';
import Snowman from '../components/Snowman.jsx';
import GiftBox from '../components/GiftBox.jsx';

export default function Welcome({ config, onUnlockAudio, onEnter }) {
  const [opening, setOpening] = useState(false);
  const [triggerKey, setTriggerKey] = useState(0);
  const enterTimerRef = useRef(null);
  const enteredRef = useRef(false);

  useEffect(() => {
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    };
  }, []);

  const handleGiftStart = () => {
    // Unlock audio immediately inside the user's click/tap gesture for iOS Safari
    onUnlockAudio?.();
    if (!opening) {
      setOpening(true);
    }
  };

  const handleButtonClick = () => {
    if (opening) return;
    handleGiftStart();
    setTriggerKey((k) => k + 1);
  };

  const handleGiftOpened = () => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    enterTimerRef.current = setTimeout(() => {
      onEnter();
    }, 900);
  };

  return (
    <motion.section
      className="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(4px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="welcome-fairy-top">
        <FairyLights />
      </div>

      <div className="welcome-content">
        <motion.div
          className="welcome-ribbon-tag"
          initial={{ y: -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          <Sparkles size={14} />
          A Digital Christmas Gift Made With Love
          <Sparkles size={14} />
        </motion.div>

        <motion.h1
          className="welcome-title"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          {config.welcomeTitle}
        </motion.h1>

        <motion.p
          className="welcome-subtitle"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.22 }}
        >
          {config.welcomeSubtitle}
        </motion.p>

        <div className="welcome-stage">
          <div className="welcome-snow-ground" aria-hidden="true" />

          {/* Interactive Big Gift Box */}
          <motion.div
            className="welcome-side-gift"
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32 }}
          >
            <GiftBox
              size={146}
              boxColor="#F4C6D8"
              boxShade="#E9A3BC"
              ribbonColor="#D98591"
              triggerOpenKey={triggerKey}
              onStartOpen={handleGiftStart}
              onOpenComplete={handleGiftOpened}
              ariaLabel="Open your special Christmas gift"
            />
          </motion.div>

          {/* Center Pink Christmas Tree */}
          <motion.div
            className="welcome-tree-wrap"
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.18, type: 'spring', stiffness: 120 }}
          >
            <ChristmasTree showPresents glowing className="responsive-svg" />
          </motion.div>

          {/* Animated Waving Snowman */}
          <motion.div
            className="welcome-snowman-wrap"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.38 }}
          >
            <Snowman className="responsive-svg" />
          </motion.div>
        </div>

        <motion.div
          className="welcome-cta-area"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <motion.button
            type="button"
            className="btn-pink"
            onClick={handleButtonClick}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.95 }}
            disabled={opening}
          >
            {opening ? 'Opening Your Wonderland... ✨' : config.welcomeButton}
          </motion.button>
          <span className="welcome-mini-hint">
            Tap the gift box or the button above (turns on gentle Christmas music too 🎵)
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}
