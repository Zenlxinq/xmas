import React from 'react';

const BULBS = [
  { x: 50, y: 24, color: '#FFD89E', delay: '0s' },
  { x: 130, y: 31, color: '#F9B8CE', delay: '0.5s' },
  { x: 215, y: 23, color: '#FFF0C2', delay: '1.1s' },
  { x: 300, y: 32, color: '#F4A6BE', delay: '0.3s' },
  { x: 390, y: 22, color: '#FFD89E', delay: '0.8s' },
  { x: 475, y: 32, color: '#F8C6D8', delay: '1.4s' },
  { x: 560, y: 23, color: '#FFF0C2', delay: '0.2s' },
  { x: 645, y: 31, color: '#E99EB4', delay: '0.9s' },
  { x: 730, y: 23, color: '#FFD89E', delay: '1.6s' },
  { x: 815, y: 32, color: '#F9B8CE', delay: '0.4s' },
  { x: 900, y: 22, color: '#FFF0C2', delay: '1.0s' },
  { x: 985, y: 31, color: '#F4A6BE', delay: '0.6s' },
  { x: 1070, y: 23, color: '#FFD89E', delay: '1.2s' },
  { x: 1150, y: 30, color: '#F9B8CE', delay: '0.1s' },
];

export default function FairyLights({ className = '' }) {
  return (
    <div className={`fairy-lights ${className}`} aria-hidden="true">
      {/* xMidYMin slice preserves round bulb proportions on narrow mobile screens */}
      <svg viewBox="0 0 1200 54" preserveAspectRatio="xMidYMin slice">
        <path
          d="M0,12 Q100,40 200,18 T400,20 T600,18 T800,20 T1000,18 T1200,22"
          fill="none"
          stroke="rgba(168, 126, 141, 0.42)"
          strokeWidth="2.2"
        />
        {BULBS.map((b, idx) => (
          <g key={idx}>
            <line
              x1={b.x}
              y1={b.y - 8}
              x2={b.x}
              y2={b.y}
              stroke="rgba(168, 126, 141, 0.48)"
              strokeWidth="1.5"
            />
            <rect
              x={b.x - 3}
              y={b.y - 1}
              width="6"
              height="4"
              rx="1.5"
              fill="#C79FA9"
            />
            <ellipse
              cx={b.x}
              cy={b.y + 8}
              rx="5.5"
              ry="7.5"
              fill={b.color}
              className="bulb-glow"
              style={{
                color: b.color,
                animationDelay: b.delay,
              }}
            />
            <ellipse
              cx={b.x - 1.5}
              cy={b.y + 6}
              rx="1.8"
              ry="2.6"
              fill="rgba(255,255,255,0.8)"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
