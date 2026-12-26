import React, { useMemo, useEffect, useState } from 'react';

function useIsCompactViewport() {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 680 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(max-width: 680px)');
    const onChange = (e) => setCompact(e.matches);
    setCompact(mq.matches);

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    // Safari < 14 fallback
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return compact;
}

export default function Snowfall({ density = 42, includeStars = true }) {
  const isCompact = useIsCompactViewport();
  const effectiveDensity = isCompact ? Math.min(density, 18) : density;
  const starCount = isCompact ? 12 : 24;

  const flakes = useMemo(() => {
    return Array.from({ length: effectiveDensity }, (_, i) => {
      const isStar = i % 7 === 0;
      const size = isStar ? 10 + (i % 5) * 2.2 : 4 + (i % 5) * 1.4;
      const left = ((i * 37.3) % 100).toFixed(2);
      const duration = (9 + (i % 9) * 1.6).toFixed(2);
      const delay = -((i * 1.37) % 14).toFixed(2);
      const driftX = (i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 6);
      const opacity = (0.45 + (i % 5) * 0.11).toFixed(2);
      return { id: i, isStar, size, left, duration, delay, driftX, opacity };
    });
  }, [effectiveDensity]);

  const stars = useMemo(() => {
    if (!includeStars) return [];
    return Array.from({ length: starCount }, (_, i) => ({
      id: i,
      left: `${((i * 43.7 + 7) % 96).toFixed(1)}%`,
      top: `${((i * 29.3 + 4) % 90).toFixed(1)}%`,
      size: 4 + (i % 4) * 2,
      delay: `${((i * 0.41) % 3.2).toFixed(2)}s`,
      duration: `${(2.6 + (i % 4) * 0.7).toFixed(2)}s`,
    }));
  }, [includeStars, starCount]);

  return (
    <div className="snowfall-layer" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={`star-${s.id}`}
          className="twinkle-star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
      {flakes.map((f) =>
        f.isStar ? (
          <span
            key={f.id}
            className="snowflake snowflake--star"
            style={{
              left: `${f.left}%`,
              fontSize: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift-x': `${f.driftX}px`,
            }}
          >
            ✦
          </span>
        ) : (
          <span
            key={f.id}
            className="snowflake"
            style={{
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift-x': `${f.driftX}px`,
            }}
          />
        )
      )}
    </div>
  );
}
