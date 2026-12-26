import React, { useId } from 'react';
import { motion } from 'framer-motion';

export default function ChristmasTree({ showPresents = true, glowing = true, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const topId = `treeTop-${uid}`;
  const midId = `treeMid-${uid}`;
  const botId = `treeBot-${uid}`;
  const starId = `starGlow-${uid}`;

  return (
    <svg
      viewBox="0 0 280 340"
      className={`responsive-svg ${className}`}
      role="img"
      aria-label="Decorated pastel pink Christmas tree"
    >
      <defs>
        <linearGradient id={topId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE4ED" />
          <stop offset="100%" stopColor="#F2BDD2" />
        </linearGradient>
        <linearGradient id={midId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9D2E1" />
          <stop offset="100%" stopColor="#E9A3BC" />
        </linearGradient>
        <linearGradient id={botId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3BED2" />
          <stop offset="100%" stopColor="#DB8FA8" />
        </linearGradient>
        <radialGradient id={starId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8D6" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#F5C77E" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F5C77E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="140" cy="306" rx="92" ry="14" fill="rgba(185, 118, 141, 0.2)" />

      {/* Trunk */}
      <rect x="122" y="266" width="36" height="40" rx="8" fill="#B9877F" />
      <rect x="122" y="266" width="12" height="40" rx="6" fill="rgba(255,255,255,0.18)" />

      {/* Bottom tier */}
      <path
        d="M140,144 C172,188 214,226 238,266 C206,276 172,280 140,280 C108,280 74,276 42,266 C66,226 108,188 140,144 Z"
        fill={`url(#${botId})`}
      />
      {/* Snow scallop bottom */}
      <path
        d="M42,266 Q66,256 88,268 T140,270 T192,268 T238,266 C220,278 182,284 140,284 C98,284 60,278 42,266 Z"
        fill="#FFF9F8"
        opacity="0.72"
      />

      {/* Middle tier */}
      <path
        d="M140,94 C168,136 198,170 216,204 C188,214 164,218 140,218 C116,218 92,214 64,204 C82,170 112,136 140,94 Z"
        fill={`url(#${midId})`}
      />
      <path
        d="M64,204 Q88,195 110,206 T160,207 T216,204 C198,216 170,221 140,221 C110,221 82,216 64,204 Z"
        fill="#FFF9F8"
        opacity="0.75"
      />

      {/* Top tier */}
      <path
        d="M140,48 C160,82 180,112 194,142 C174,150 156,154 140,154 C124,154 106,150 86,142 C100,112 120,82 140,48 Z"
        fill={`url(#${topId})`}
      />
      <path
        d="M86,142 Q108,134 128,144 T172,143 T194,142 C178,152 158,156 140,156 C122,156 102,152 86,142 Z"
        fill="#FFF9F8"
        opacity="0.82"
      />

      {/* Pearl garlands */}
      <path
        d="M106,126 Q140,148 176,124"
        fill="none"
        stroke="#FFF8F0"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeDasharray="1 7"
      />
      <path
        d="M86,184 Q140,214 196,182"
        fill="none"
        stroke="#FFF8F0"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="1 8"
      />
      <path
        d="M66,242 Q140,274 214,240"
        fill="none"
        stroke="#FFF8F0"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeDasharray="1 8.5"
      />

      {/* Cute satin bows */}
      {[
        { x: 140, y: 112, scale: 0.78 },
        { x: 108, y: 174, scale: 0.85 },
        { x: 178, y: 230, scale: 0.9 },
      ].map((bow, i) => (
        <g key={i} transform={`translate(${bow.x}, ${bow.y}) scale(${bow.scale})`}>
          <path d="M0,0 C-12,-10 -20,-2 -16,6 C-12,12 -4,4 0,0 Z" fill="#D98591" />
          <path d="M0,0 C12,-10 20,-2 16,6 C12,12 4,4 0,0 Z" fill="#D98591" />
          <path d="M-2,2 L-8,15 M2,2 L8,15" stroke="#D98591" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="4" fill="#FFF0E2" />
        </g>
      ))}

      {/* Ornaments */}
      {[
        { cx: 120, cy: 132, r: 6.5, fill: '#FFF0E2' },
        { cx: 162, cy: 130, r: 6.5, fill: '#F5C77E' },
        { cx: 140, cy: 168, r: 7.5, fill: '#D98591' },
        { cx: 92, cy: 196, r: 7, fill: '#F5C77E' },
        { cx: 172, cy: 186, r: 7, fill: '#FFF0E2' },
        { cx: 196, cy: 198, r: 6, fill: '#D98591' },
        { cx: 80, cy: 252, r: 8, fill: '#D98591' },
        { cx: 120, cy: 238, r: 7.5, fill: '#F5C77E' },
        { cx: 152, cy: 256, r: 8, fill: '#FFF0E2' },
        { cx: 204, cy: 254, r: 7.5, fill: '#F5C77E' },
      ].map((o, i) => (
        <g key={i}>
          <circle cx={o.cx} cy={o.cy} r={o.r} fill={o.fill} />
          <circle cx={o.cx - o.r * 0.3} cy={o.cy - o.r * 0.3} r={o.r * 0.3} fill="rgba(255,255,255,0.8)" />
        </g>
      ))}

      {/* Twinkling fairy light dots */}
      {glowing &&
        [
          { cx: 132, cy: 92, delay: '0s' },
          { cx: 154, cy: 108, delay: '0.7s' },
          { cx: 112, cy: 150, delay: '1.2s' },
          { cx: 168, cy: 158, delay: '0.3s' },
          { cx: 126, cy: 204, delay: '1.5s' },
          { cx: 186, cy: 212, delay: '0.9s' },
          { cx: 98, cy: 232, delay: '0.5s' },
          { cx: 140, cy: 226, delay: '1.8s' },
          { cx: 170, cy: 262, delay: '0.2s' },
        ].map((l, i) => (
          <circle
            key={i}
            cx={l.cx}
            cy={l.cy}
            r="4.2"
            fill="#FFF7C8"
            className="bulb-glow"
            style={{ color: '#FFE39E', animationDelay: l.delay }}
          />
        ))}

      {/* Shining Star Topper */}
      <g transform="translate(140, 38)">
        {glowing && <circle cx="0" cy="0" r="28" fill={`url(#${starId})`} />}
        <motion.path
          d="M0,-20 L5.8,-6.2 L20.5,-5.2 L9.2,4.8 L12.8,19.2 L0,11.4 L-12.8,19.2 L-9.2,4.8 L-20.5,-5.2 L-5.8,-6.2 Z"
          fill="#F7CE7D"
          stroke="#FFF5DC"
          strokeWidth="2"
          strokeLinejoin="round"
          animate={glowing ? { scale: [1, 1.09, 1], rotate: [-2, 2, -2] } : undefined}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* Cute little presents under the tree */}
      {showPresents && (
        <g>
          {/* Left cream box */}
          <g transform="translate(64, 272)">
            <rect width="42" height="34" rx="6" fill="#FFF0E2" stroke="#E9D2BE" strokeWidth="1.2" />
            <rect x="17" y="0" width="8" height="34" fill="#E9A3BC" />
            <rect x="0" y="13" width="42" height="7" fill="#E9A3BC" />
            <path d="M21,0 C13,-9 6,-3 12,2 M21,0 C29,-9 36,-3 30,2" fill="none" stroke="#E9A3BC" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Right pink box */}
          <g transform="translate(174, 266)">
            <rect width="46" height="40" rx="7" fill="#F4C6D8" stroke="#E4A9C0" strokeWidth="1.2" />
            <rect x="19" y="0" width="8" height="40" fill="#FFF0E2" />
            <rect x="0" y="16" width="46" height="8" fill="#FFF0E2" />
            <path d="M23,0 C14,-10 7,-3 13,2 M23,0 C32,-10 39,-3 33,2" fill="none" stroke="#FFF0E2" strokeWidth="3.2" strokeLinecap="round" />
          </g>
          {/* Front mini rose box */}
          <g transform="translate(116, 282)">
            <rect width="34" height="28" rx="6" fill="#D98591" />
            <rect x="14" y="0" width="6" height="28" fill="#FCE4ED" />
            <rect x="0" y="11" width="34" height="6" fill="#FCE4ED" />
          </g>
        </g>
      )}
    </svg>
  );
}
