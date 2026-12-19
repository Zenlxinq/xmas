import React, { useMemo } from 'react';

export default function Snowfall({ density = 42, includeStars = true }) {
  const flakes = useMemo(() => {
    return Array.from({ length: density }, (_, i) => {
      const isStar = i % 7 === 0;
      const size = isStar ? 10 + (i % 5) * 2.5 : 4 + (i % 6) * 1.4;
      const left = ((i * 37.3) % 100).toFixed(2);
      const duration = (9 + (i % 9) * 1.6).toFixed(2);
      const delay = -((i * 1.37) % 14).toFixed(2);
      const driftX = (i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 7);
      const opacity = (0.45 + (i % 5) * 0.11).toFixed(2);
      return { id: i, isStar, size, left, duration, delay, driftX, opacity };
    });
  }, [density]);

  const stars = useMemo(() => {
    if (!includeStars) return [];
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: `${((i * 43.7 + 7) % 96).toFixed(1)}%`,
      top: `${((i * 29.3 + 4) % 90).toFixed(1)}%`,
      size: 4 + (i % 4) * 2,
      delay: `${((i * 0.41) % 3.2).toFixed(2)}s`,
      duration: `${(2.6 + (i % 4) * 0.7).toFixed(2)}s`,
    }));
  }, [includeStars]);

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
