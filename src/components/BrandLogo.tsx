import React from 'react';

interface DashRoofEmblemProps {
  className?: string;
  gradientId?: string;
}

export function DashRoofEmblem({
  className = 'w-28 h-auto',
  gradientId = 'dash-gold-roof',
}: DashRoofEmblemProps) {
  const strokeId = `${gradientId}-rim`;
  return (
    <svg
      viewBox="0 0 400 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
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

      {/* Outer sweeping pagoda roof */}
      <path
        d="M200 10 C235 46 276 70 326 84 L318 93 C271 78 232 56 200 26 C168 56 129 78 82 93 L74 84 C124 70 165 46 200 10 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />

      {/* Inner nested curved chevron peak */}
      <path
        d="M200 39 C218 59 242 74 270 84 C244 79 220 67 200 50 C180 67 156 79 130 84 C158 74 182 59 200 39 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.2"
      />

      {/* Left horizontal upturned side eave dash */}
      <path
        d="M20 94 C36 96 64 95 94 95 L104 107 L32 107 C26 107 22 101 20 94 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.4"
      />

      {/* Right horizontal upturned side eave dash */}
      <path
        d="M380 94 C364 96 336 95 306 95 L296 107 L368 107 C374 107 378 101 380 94 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.4"
      />
    </svg>
  );
}

interface DashWordmarkProps {
  className?: string;
  gradientId?: string;
}

export function DashWordmark({
  className = 'w-28 h-auto',
  gradientId = 'dash-gold-wordmark',
}: DashWordmarkProps) {
  const strokeId = `${gradientId}-rim`;
  return (
    <svg
      viewBox="0 0 400 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="DASH"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCE38A" />
          <stop offset="50%" stopColor="#E5B84B" />
          <stop offset="100%" stopColor="#C18812" />
        </linearGradient>
        <linearGradient id={strokeId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="100%" stopColor="#9A6808" />
        </linearGradient>
      </defs>

      {/* D — Luxury high-contrast serif */}
      <path
        d="M34 14 H76 C106 14 123 30 123 55 C123 80 106 96 76 96 H34 V93 C42 92 46 89 46 82 V28 C46 21 42 18 34 17 V14 Z M64 21 V89 H74 C93 89 103 77 103 55 C103 33 93 21 74 21 H64 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.3"
      />

      {/* A — Iconic curved calligraphic left leg & sweeping upward crossbar cut */}
      <path
        d="M148 14 H174 L199 84 C201 90 205 92 211 93 V96 H171 V93 C177 92 180 89 178 82 L171 60 C156 67 146 79 144 96 H121 C124 62 138 35 154 20 C150 18 147 17 144 17 V14 Z M162 28 C150 40 140 58 136 81 C146 65 158 55 169 51 L162 28 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.3"
      />

      {/* S — High-contrast luxury serif */}
      <path
        d="M273 14 H277 V39 H273 C269 27 260 20 249 20 C239 20 232 25 232 33 C232 41 239 45 253 50 C272 56 282 64 282 77 C282 90 269 98 251 98 C239 98 231 95 224 91 L220 97 H216 V69 H220 C225 83 236 91 249 91 C260 91 267 86 267 78 C267 70 259 65 244 60 C227 54 217 47 217 34 C217 21 229 12 246 12 C256 12 264 15 269 19 L273 14 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.3"
      />

      {/* H — Wide luxury serif with bracketed serifs */}
      <path
        d="M286 14 H324 V17 C317 18 314 21 314 28 V50 H341 V28 C341 21 338 18 331 17 V14 H369 V17 C362 18 359 21 359 28 V82 C359 89 362 92 369 93 V96 H331 V93 C338 92 341 89 341 82 V57 H314 V82 C314 89 317 92 324 93 V96 H286 V93 C293 92 296 89 296 82 V28 C296 21 293 18 286 17 V14 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.3"
      />
    </svg>
  );
}

interface DashLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  gradientId?: string;
}

export function DashLogo({
  size = 'md',
  className = '',
  gradientId = 'dash-gold-logo',
}: DashLogoProps) {
  const sizes = {
    sm: { width: 'w-14 sm:w-16' },
    md: { width: 'w-20 sm:w-24' },
    lg: { width: 'w-36 sm:w-44' },
    xl: { width: 'w-48 sm:w-64' },
  };

  const current = sizes[size];

  return (
    <div className={`inline-flex flex-col items-center ${current.width} ${className}`}>
      <DashRoofEmblem
        className="w-full h-auto block"
        gradientId={`${gradientId}-roof`}
      />
      <DashWordmark
        className="w-full h-auto block -mt-[2%]"
        gradientId={`${gradientId}-text`}
      />
    </div>
  );
}
