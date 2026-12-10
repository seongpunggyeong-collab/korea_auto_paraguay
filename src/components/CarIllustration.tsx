import React from 'react';
import type { VehicleCategory } from '../data/vehicles';

interface CarIllustrationProps {
  category: VehicleCategory;
  bodyTone: {
    highlight: string;
    mid: string;
    shadow: string;
  };
  uid: string;
  className?: string;
}

/**
 * Clean architectural studio profile silhouette matched to each vehicle category and metallic paint tone.
 * Provides crisp visual differentiation without distorted CSS rectangles or external placeholder URLs.
 */
export const CarIllustration: React.FC<CarIllustrationProps> = ({
  category,
  bodyTone,
  uid,
  className = '',
}) => {
  const bodyGradId = `car-body-${uid}`;
  const glassGradId = `car-glass-${uid}`;
  const rimGradId = `car-rim-${uid}`;

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-[#ECEFF4] ${className}`}
    >
      {/* Subtle architectural blueprint grid & studio floor horizon */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 30, 50, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 30, 50, 0.04) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-b from-[#DFE5EE] to-[#D4DCE7] border-t border-[#CBD5E1]/80"
      />

      <svg
        viewBox="0 0 420 190"
        className="relative z-10 w-[86%] max-w-[340px] h-auto drop-shadow-[0_12px_18px_rgba(11,31,56,0.14)]"
        role="img"
        aria-label={`${category} studio profile`}
      >
        <defs>
          <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={bodyTone.highlight} />
            <stop offset="52%" stopColor={bodyTone.mid} />
            <stop offset="100%" stopColor={bodyTone.shadow} />
          </linearGradient>
          <linearGradient id={glassGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E3A5F" />
            <stop offset="55%" stopColor="#0F233D" />
            <stop offset="100%" stopColor="#284B75" />
          </linearGradient>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="210" cy="153" rx="154" ry="9" fill="#0B1F38" opacity="0.24" />

        {category === 'SUV' && (
          <g>
            {/* Main SUV silhouette */}
            <path
              d="M48 122 L54 90 Q58 80 76 76 L132 72 L166 44 Q174 38 192 38 L292 38 Q312 38 326 54 L350 82 Q370 86 374 102 L374 126 Q374 134 362 135 L334 135 A32 32 0 0 0 270 135 L150 135 A32 32 0 0 0 86 135 L58 135 Q48 135 48 122 Z"
              fill={`url(#${bodyGradId})`}
              stroke="#0B1F38"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            {/* Roof rails */}
            <path d="M174 37 L294 37" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            {/* Cabin greenhouse */}
            <path
              d="M144 74 L173 46 Q180 43 194 43 L286 43 Q302 43 314 58 L334 77 Z"
              fill={`url(#${glassGradId})`}
            />
            {/* B/C pillars */}
            <rect x="228" y="43" width="6" height="33" fill="#0B1F38" />
            <rect x="282" y="43" width="5" height="33" fill="#0B1F38" opacity="0.85" />
            {/* Character crease line */}
            <path d="M84 94 L344 88" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="1.5" />
            {/* Headlight & Taillight */}
            <path d="M52 92 L76 89 L72 99 L51 101 Z" fill="#F8FAFC" />
            <path d="M52 96 L72 95" stroke="#F2B42D" strokeWidth="2" />
            <path d="M358 84 L373 88 L373 99 L355 97 Z" fill="#DC2626" opacity="0.88" />
            {/* Side mirror */}
            <ellipse cx="148" cy="76" rx="8" ry="5" fill={bodyTone.mid} stroke="#0B1F38" strokeOpacity="0.25" />
            {/* Door handles */}
            <rect x="182" y="88" width="14" height="3.5" rx="1.5" fill="#1E293B" opacity="0.55" />
            <rect x="252" y="87" width="14" height="3.5" rx="1.5" fill="#1E293B" opacity="0.55" />
          </g>
        )}

        {category === 'Sedán' && (
          <g>
            {/* Sleek Sedan silhouette */}
            <path
              d="M42 124 L48 99 Q54 88 76 83 L134 77 L174 47 Q184 41 206 41 L272 41 Q294 41 324 72 L364 81 Q376 84 378 98 L377 125 Q376 134 363 135 L332 135 A30 30 0 0 0 272 135 L146 135 A30 30 0 0 0 86 135 L54 135 Q42 134 42 124 Z"
              fill={`url(#${bodyGradId})`}
              stroke="#0B1F38"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            {/* Cabin glass */}
            <path
              d="M148 76 L180 48 Q190 45 206 45 L268 45 Q286 45 312 72 Z"
              fill={`url(#${glassGradId})`}
            />
            <rect x="224" y="45" width="5.5" height="30" fill="#0B1F38" />
            {/* Beltline */}
            <path d="M76 96 L355 88" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" />
            {/* Lights */}
            <path d="M46 98 L74 93 L70 103 L45 106 Z" fill="#F8FAFC" />
            <path d="M47 102 L70 99" stroke="#F2B42D" strokeWidth="1.8" />
            <path d="M358 84 L376 89 L376 99 L355 96 Z" fill="#DC2626" opacity="0.88" />
            <ellipse cx="152" cy="78" rx="7.5" ry="4.5" fill={bodyTone.mid} stroke="#0B1F38" strokeOpacity="0.25" />
            <rect x="184" y="89" width="14" height="3.2" rx="1.5" fill="#1E293B" opacity="0.55" />
            <rect x="248" y="88" width="14" height="3.2" rx="1.5" fill="#1E293B" opacity="0.55" />
          </g>
        )}

        {category === 'Hatchback' && (
          <g>
            {/* Compact Crossover / Hatchback silhouette */}
            <path
              d="M52 123 L58 93 Q63 82 82 78 L136 73 L170 44 Q180 39 198 39 L298 39 Q315 39 326 56 L346 84 Q362 88 364 103 L363 126 Q362 134 350 135 L324 135 A30 30 0 0 0 264 135 L152 135 A30 30 0 0 0 92 135 L64 135 Q52 134 52 123 Z"
              fill={`url(#${bodyGradId})`}
              stroke="#0B1F38"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <path
              d="M148 73 L176 46 Q184 44 198 44 L292 44 Q306 44 316 58 L334 78 Z"
              fill={`url(#${glassGradId})`}
            />
            <rect x="228" y="44" width="5.5" height="32" fill="#0B1F38" />
            <path d="M84 95 L336 89" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="1.5" />
            <path d="M56 94 L80 90 L76 100 L55 102 Z" fill="#F8FAFC" />
            <path d="M56 98 L75 96" stroke="#F2B42D" strokeWidth="1.8" />
            <path d="M348 86 L362 90 L362 100 L345 97 Z" fill="#DC2626" opacity="0.88" />
            <ellipse cx="152" cy="76" rx="7.5" ry="4.5" fill={bodyTone.mid} stroke="#0B1F38" strokeOpacity="0.25" />
            <rect x="184" y="88" width="14" height="3.2" rx="1.5" fill="#1E293B" opacity="0.55" />
            <rect x="248" y="87" width="14" height="3.2" rx="1.5" fill="#1E293B" opacity="0.55" />
          </g>
        )}

        {/* Wheels (consistent across profiles) */}
        {[category === 'Hatchback' ? 122 : 118, category === 'Hatchback' ? 294 : 302].map(
          (cx, idx) => (
            <g key={idx} transform={`translate(${cx}, 134)`}>
              <circle r="24" fill="#141E2B" />
              <circle r="17.5" fill={`url(#${rimGradId})`} />
              <circle r="14" fill="none" stroke="#0B1F38" strokeOpacity="0.3" strokeWidth="1.5" />
              {[0, 72, 144, 216, 288].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="0"
                  x2={Math.cos((deg * Math.PI) / 180) * 14}
                  y2={Math.sin((deg * Math.PI) / 180) * 14}
                  stroke="#0B1F38"
                  strokeOpacity="0.55"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              ))}
              <circle r="4.5" fill="#0B1F38" />
              <circle r="1.8" fill="#F2B42D" />
            </g>
          )
        )}
      </svg>
    </div>
  );
};
