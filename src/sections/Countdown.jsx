import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarHeart } from 'lucide-react';

function getChristmasState(now) {
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed, Dec = 11
  const date = now.getDate();

  if (month === 11 && date === 25) {
    return {
      status: 'today',
      badge: '🎄 It’s Finally Here!',
      headline: 'Merry Christmas Day, My Love! ♡',
      message: 'Today is Christmas! Every sparkle, hug, and cozy smile belongs to us today.',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  // After Dec 25 (Dec 26 - Dec 31): note that Christmas just passed & count softly to next year
  const hasJustPassed = month === 11 && date > 25;
  const targetYear = hasJustPassed ? year + 1 : year;
  const target = new Date(targetYear, 11, 25, 0, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (hasJustPassed) {
    return {
      status: 'passed',
      badge: '✨ Still Glowing With Holiday Magic',
      headline: `Christmas ${year} Has Passed — Counting to Next Year`,
      message: `I hope this Christmas was filled with warm memories. Only ${days} more days until we wrap ourselves in pink ribbons again!`,
      days,
      hours,
      minutes,
      seconds,
    };
  }

  return {
    status: 'approaching',
    badge: '❄️ Almost Christmas!',
    headline: `Counting Down to December 25, ${targetYear}`,
    message: 'Every ticking second brings us closer to cozy hugs, fairy lights, and Christmas magic together. ♡',
    days,
    hours,
    minutes,
    seconds,
  };
}

function FlipDigit({ value, label }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="countdown-card">
      <div style={{ position: 'relative', minHeight: '1.1em', overflow: 'hidden' }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            className="countdown-number"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="countdown-label">{label}</div>
    </div>
  );
}

export default function Countdown() {
  const [info, setInfo] = useState(() => getChristmasState(new Date()));

  useEffect(() => {
    const timer = setInterval(() => {
      setInfo(getChristmasState(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown" className="section-shell">
      <div className="countdown-wrap">
        <div className="section-badge">
          <CalendarHeart size={14} /> Christmas Countdown
        </div>
        <h2 className="section-title" style={{ marginBottom: 8 }}>
          {info.headline}
        </h2>
        <p className="section-subtitle" style={{ maxWidth: 560, margin: '0 auto' }}>
          {info.message}
        </p>

        <div className="countdown-grid">
          <FlipDigit value={info.days} label="Days" />
          <FlipDigit value={info.hours} label="Hours" />
          <FlipDigit value={info.minutes} label="Minutes" />
          <FlipDigit value={info.seconds} label="Seconds" />
        </div>

        <div className="countdown-status-pill">{info.badge}</div>
      </div>
    </section>
  );
}
