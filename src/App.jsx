import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from './data/config.js';
import Snowfall from './components/Snowfall.jsx';
import FloatingDecor from './components/FloatingDecor.jsx';
import CursorSparkles from './components/CursorSparkles.jsx';
import Navbar from './components/Navbar.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import Welcome from './sections/Welcome.jsx';
import Home from './sections/Home.jsx';
import Memories from './sections/Memories.jsx';
import LoveLetter from './sections/LoveLetter.jsx';
import Surprise from './sections/Surprise.jsx';
import MiniGame from './sections/MiniGame.jsx';
import Countdown from './sections/Countdown.jsx';
import SecretMessage from './sections/SecretMessage.jsx';
import FinalMessage from './sections/FinalMessage.jsx';

const SECTION_IDS = ['home', 'memories', 'letter', 'surprise', 'game', 'countdown', 'secret'];

export default function App() {
  const [entered, setEntered] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const musicPlayerRef = useRef(null);

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (el) {
      try {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch {
        el.scrollIntoView(true);
      }
      setActiveSection(id);
    }
  };

  // Track active section pill while scrolling (guarded for older WebViews)
  useEffect(() => {
    if (!entered || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.22, 0.45, 0.65], rootMargin: '-12% 0px -30% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entered]);

  const handleUnlockAudio = () => {
    // Must execute synchronously inside user click/tap handler for iOS Safari
    musicPlayerRef.current?.startPlaybackFromGesture();
  };

  const handleEnterWonderland = () => {
    setEntered(true);
    try {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="app-root">
      <Snowfall density={entered ? 34 : 44} includeStars />
      <FloatingDecor />
      <CursorSparkles />

      <AnimatePresence mode="wait">
        {!entered ? (
          <Welcome
            key="welcome"
            config={SITE_CONFIG}
            onUnlockAudio={handleUnlockAudio}
            onEnter={handleEnterWonderland}
          />
        ) : (
          <motion.main
            key="wonderland"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

            <Home config={SITE_CONFIG} onNavigate={handleNavigate} />
            <Memories />
            <LoveLetter letter={SITE_CONFIG.loveLetter} />
            <Surprise />
            <MiniGame />
            <Countdown />
            <SecretMessage secret={SITE_CONFIG.secretMessage} />
            <FinalMessage
              finalMessage={SITE_CONFIG.finalMessage}
              onScrollTop={() => handleNavigate('home')}
            />
          </motion.main>
        )}
      </AnimatePresence>

      <MusicPlayer ref={musicPlayerRef} musicConfig={SITE_CONFIG.music} visible={entered} />
    </div>
  );
}
