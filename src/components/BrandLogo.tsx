import React from 'react';

interface DashLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  gradientId?: string;
}

/**
 * Crisp, unclipped scalable vector DASH logo with generous viewBox="0 0 360 190"
 * and overflow="visible" so both the double-peaked Chinese pagoda eaves and the
 * bespoke DASH serif wordmark render 100% intact at every size.
 */
export function DashLogo({
  size = 'md',
  className = '',
  gradientId = 'dash-gold-logo',
}: DashLogoProps) {
  const sizes = {
    sm: 'h-11 sm:h-[52px] w-auto',
    md: 'h-16 sm:h-20 w-auto',
    lg: 'h-28 sm:h-36 w-auto',
    xl: 'h-36 sm:h-48 w-auto',
  };

  const strokeId = `${gradientId}-rim`;

  return (
    <svg
      viewBox="0 0 360 190"
      overflow="visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizes[size]} select-none block ${className}`}
      role="img"
      aria-label="DASH"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCE38A" />
          <stop offset="48%" stopColor="#E5B84B" />
          <stop offset="100%" stopColor="#C18812" />
        </linearGradient>
        <linearGradient id={strokeId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="100%" stopColor="#9A6808" />
        </linearGradient>
      </defs>

      {/* Top Pagoda Roof Emblem */}
      <g>
        {/* Outer sweeping pagoda roof */}
        <path
          d="M180 8 C212 41 250 63 296 76 L289 84 C246 70 210 50 180 22 C150 50 114 70 71 84 L64 76 C110 63 148 41 180 8 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.4"
          strokeLinejoin="miter"
        />

        {/* Inner nested curved chevron peak */}
        <path
          d="M180 34 C196 52 218 66 244 76 C220 71 198 60 180 44 C162 60 140 71 116 76 C142 66 164 52 180 34 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.1"
        />

        {/* Left horizontal upturned side eave dash */}
        <path
          d="M14 84 C28 86 54 85 82 85 L91 96 L25 96 C20 96 16 91 14 84 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.3"
        />

        {/* Right horizontal upturned side eave dash */}
        <path
          d="M346 84 C332 86 306 85 278 85 L269 96 L335 96 C340 96 344 91 346 84 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.3"
        />
      </g>

      {/* Bottom Bespoke Serif DASH Wordmark */}
      <g transform="translate(0, 96)">
        {/* D — Luxury high-contrast serif */}
        <path
          d="M24 10 H63 C91 10 107 25 107 48 C107 71 91 86 63 86 H24 V83 C31 82 35 79 35 72 V24 C35 17 31 14 24 13 V10 Z M52 17 V79 H61 C79 79 88 68 88 48 C88 28 79 17 61 17 H52 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.2"
        />

        {/* A — Iconic curved calligraphic left leg & sweeping upward crossbar cut */}
        <path
          d="M131 10 H155 L178 74 C180 80 184 82 189 83 V86 H152 V83 C158 82 160 79 159 73 L152 52 C138 59 129 70 127 86 H106 C109 55 121 30 136 16 C133 14 130 13 127 13 V10 Z M144 23 C133 34 123 50 120 72 C129 57 140 48 150 44 L144 23 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.2"
        />

        {/* S — High-contrast luxury serif */}
        <path
          d="M246 10 H250 V33 H246 C242 22 234 16 224 16 C215 16 208 20 208 27 C208 35 215 38 228 43 C245 49 254 56 254 68 C254 80 242 88 225 88 C214 88 207 85 201 81 L197 87 H193 V61 H197 C202 74 212 81 224 81 C234 81 240 77 240 69 C240 62 233 57 219 53 C203 47 194 40 194 28 C194 16 205 8 221 8 C230 8 237 11 242 15 L246 10 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.2"
        />

        {/* H — Wide luxury serif with bracketed serifs */}
        <path
          d="M259 10 H294 V13 C288 14 285 17 285 24 V44 H310 V24 C310 17 307 14 301 13 V10 H336 V13 C330 14 327 17 327 24 V72 C327 79 330 82 336 83 V86 H301 V83 C307 82 310 79 310 72 V50 H285 V72 C285 79 288 82 294 83 V86 H259 V83 C265 82 268 79 268 72 V24 C268 17 265 14 259 13 V10 Z"
          fill={`url(#${gradientId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}
