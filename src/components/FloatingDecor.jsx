import React from 'react';

const ITEMS = [
  { emoji: '♡', top: '12%', left: '5%', size: 22, delay: '0s', duration: '6.5s', color: '#E9A3BC' },
  { emoji: '✦', top: '24%', right: '6%', size: 18, delay: '1.1s', duration: '7.4s', color: '#F5C77E' },
  { emoji: '🎀', top: '42%', left: '3%', size: 20, delay: '2.2s', duration: '8s' },
  { emoji: '♡', top: '58%', right: '4%', size: 26, delay: '0.7s', duration: '6.8s', color: '#F4C6D8' },
  { emoji: '⋆', top: '74%', left: '8%', size: 24, delay: '1.5s', duration: '7.2s', color: '#D98591' },
  { emoji: '✨', top: '86%', right: '8%', size: 18, delay: '2.8s', duration: '8.4s' },
  { emoji: '♡', top: '36%', right: '11%', size: 15, delay: '1.9s', duration: '6.2s', color: '#D98591' },
  { emoji: '⋆', top: '64%', left: '12%', size: 16, delay: '0.4s', duration: '7.8s', color: '#F5C77E' },
];

export default function FloatingDecor() {
  return (
    <div className="floating-decor-layer" aria-hidden="true">
      {ITEMS.map((item, idx) => (
        <span
          key={idx}
          className="floating-item"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            fontSize: `${item.size}px`,
            color: item.color,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}
