import React from 'react';

export function CherryBlossomBranch({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      {/* Dark silhouetted branch */}
      <path
        d="M-10 20 C60 45 120 55 180 95 C225 125 270 140 330 165"
        stroke="#272024"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M95 52 C135 28 175 24 220 35"
        stroke="#272024"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M170 88 C195 130 220 165 265 198"
        stroke="#272024"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Soft crimson-gold blossoms */}
      {[
        { cx: 120, cy: 40, r: 9, op: 0.35 },
        { cx: 160, cy: 28, r: 11, op: 0.42 },
        { cx: 215, cy: 36, r: 8, op: 0.32 },
        { cx: 185, cy: 96, r: 12, op: 0.45 },
        { cx: 235, cy: 125, r: 9, op: 0.38 },
        { cx: 290, cy: 148, r: 10, op: 0.3 },
        { cx: 212, cy: 150, r: 8, op: 0.36 },
        { cx: 256, cy: 190, r: 10, op: 0.28 },
      ].map((b, i) => (
        <g key={i} opacity={b.op}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill="#DC2626" opacity="0.25" />
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.55} fill="#F5D0D0" opacity="0.55" />
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.2} fill="#D4AF37" />
        </g>
      ))}
    </svg>
  );
}

export function HangingSilkLantern({
  className = '',
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md';
}) {
  const dims = size === 'sm' ? 'w-12 h-24' : 'w-16 h-32';
  return (
    <div className={`pointer-events-none relative flex flex-col items-center ${className}`} aria-hidden="true">
      {/* Ambient crimson halo */}
      <div
        className="absolute top-6 w-36 h-36 rounded-full blur-2xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(239,68,68,0.65) 0%, rgba(153,27,27,0.2) 55%, transparent 75%)',
        }}
      />
      <svg viewBox="0 0 64 130" fill="none" className={`${dims} relative z-10`}>
        {/* Cord */}
        <line x1="32" y1="0" x2="32" y2="24" stroke="#D4AF37" strokeWidth="1.2" opacity="0.7" />
        {/* Top cap */}
        <rect x="23" y="23" width="18" height="4" rx="1" fill="#D4AF37" />
        {/* Silk body */}
        <ellipse cx="32" cy="54" rx="22" ry="27" fill="url(#lantern-silk-grad)" />
        {/* Horizontal ribs */}
        <path d="M13 42 Q32 46 51 42" stroke="#7F1D1D" strokeWidth="1" opacity="0.55" />
        <path d="M10 54 Q32 58 54 54" stroke="#7F1D1D" strokeWidth="1" opacity="0.55" />
        <path d="M13 66 Q32 70 51 66" stroke="#7F1D1D" strokeWidth="1" opacity="0.55" />
        {/* Bottom cap & tassel */}
        <rect x="23" y="80" width="18" height="4" rx="1" fill="#D4AF37" />
        <line x1="32" y1="84" x2="32" y2="118" stroke="#DC2626" strokeWidth="2.5" opacity="0.85" />
        <line x1="29" y1="84" x2="27" y2="112" stroke="#D4AF37" strokeWidth="1" opacity="0.65" />
        <line x1="35" y1="84" x2="37" y2="112" stroke="#D4AF37" strokeWidth="1" opacity="0.65" />
        <defs>
          <radialGradient id="lantern-silk-grad" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#B91C1C" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#450A0A" stopOpacity="0.95" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

const PETALS = [
  { left: '8%', duration: '19s', delay: '0s', size: 10 },
  { left: '24%', duration: '23s', delay: '-5s', size: 8 },
  { left: '48%', duration: '21s', delay: '-11s', size: 11 },
  { left: '72%', duration: '25s', delay: '-3s', size: 9 },
  { left: '89%', duration: '20s', delay: '-9s', size: 10 },
];

export function DriftingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="animate-petal-drift absolute top-0 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#FBCFE8]/40 via-[#DC2626]/30 to-transparent"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 0.7}px`,
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
