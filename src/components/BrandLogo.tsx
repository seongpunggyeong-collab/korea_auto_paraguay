import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Redrawn vector emblem inspired by the Korea Auto Paraguay showroom mark:
 * dual-tone crimson & cobalt aerodynamic car roofline silhouette paired with
 * a crisp two-line typographic lockup.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  className = 'h-11 w-auto',
}) => {
  const isDarkSurface = variant === 'dark';

  const redColor = isDarkSurface ? '#F0444D' : '#C81E2B';
  const blueColor = isDarkSurface ? '#60A5FA' : '#0E3A78';
  const wordmarkPrimary = isDarkSurface ? '#FFFFFF' : '#0B254D';
  const wordmarkAccent = isDarkSurface ? '#F87171' : '#C81E2B';

  if (compact) {
    return (
      <svg
        viewBox="0 0 216 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Korea Auto Paraguay"
      >
        {/* Red upper roofline sweep */}
        <path
          d="M8 22.5C22 19.2 38 17.5 54 17.2C69 10.2 88 5.2 114 5.2C136 5.2 156 9.8 172 17.8C162 14.2 144 9.2 114 9.2C89 9.2 71 13.6 56 20.2C40 20.5 23 21.6 8 22.5Z"
          fill={redColor}
        />
        {/* Blue lower beltline & rear aero tail */}
        <path
          d="M46 24.5C72 22.8 112 22.2 148 21.8C167 21.6 184 18.6 198 14.5C204 17.2 208 20.6 209 24.2C196 22.5 178 24.8 150 25.2C112 25.6 74 25.6 46 24.5Z"
          fill={blueColor}
        />
        {/* Front headlight / grille accent */}
        <path d="M12 25.2L34 23.6L32 25.8L10 26.8L12 25.2Z" fill={redColor} opacity="0.88" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 232 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Korea Auto Paraguay"
    >
      {/* Sleek two-tone aerodynamic car silhouette */}
      <g>
        {/* Upper crimson roofline sweep (front fender -> windshield -> roof -> fastback) */}
        <path
          d="M14 23.5C28 19.8 45 17.6 62 17.2C77 9.6 97 4 125 4C149 4 170 9.2 187 18.2C175 13.8 156 8.6 125 8.6C98 8.6 79 13.4 64 20.4C47 20.8 29 22 14 23.5Z"
          fill={redColor}
        />
        {/* Dynamic front bumper & grille wing */}
        <path
          d="M10 25.8C22 24.4 35 23.6 48 23.2L44 25.6C31 26.1 19 26.8 8 27.6L10 25.8Z"
          fill={redColor}
          opacity="0.9"
        />
        {/* Lower cobalt beltline & rear quarter sweep */}
        <path
          d="M54 25.4C82 23.8 124 23.4 162 22.6C182 22.1 199 18.8 214 14.2C220 17.2 224 21 225 24.8C210 23.1 192 25.6 163 26C124 26.5 84 26.6 54 25.4Z"
          fill={blueColor}
        />
        {/* Subtle rear spoiler accent */}
        <path
          d="M188 18.6C198 16.4 207 14 215 11.8C217 12.6 218.5 13.5 219.5 14.4C210 17 199 19 188 20.2V18.6Z"
          fill={blueColor}
          opacity="0.85"
        />
      </g>

      {/* Two-line crisp italicized automotive wordmark */}
      <g transform="translate(18, 43) skewX(-8)">
        <text
          x="0"
          y="0"
          fill={wordmarkPrimary}
          fontFamily="Outfit, Plus Jakarta Sans, system-ui, sans-serif"
          fontSize="19"
          fontWeight="700"
          letterSpacing="-0.025em"
        >
          Korea Auto
        </text>
      </g>
      <g transform="translate(42, 59) skewX(-8)">
        <text
          x="0"
          y="0"
          fill={wordmarkAccent}
          fontFamily="Outfit, Plus Jakarta Sans, system-ui, sans-serif"
          fontSize="16.5"
          fontWeight="700"
          letterSpacing="-0.015em"
        >
          Paraguay
        </text>
      </g>
    </svg>
  );
};
