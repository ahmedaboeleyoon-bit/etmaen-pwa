import React, { useId } from 'react';

interface EtmaenLogoProps {
  size?: number;
  className?: string;
  /** Optional subtle ambient halo shadow around the emblem */
  elevated?: boolean;
}

/**
 * Bespoke Etmaen (اِطْمَئِنّ) brand emblem:
 * Deep clinical emerald-teal squircle cradling two symmetrical calligraphic
 * protective arcs (sanctuary embrace / subtle stethoscope crescent), a soft
 * pillowed medical cross in ivory pearl, and a single luminous mint beacon dot.
 */
export const EtmaenLogo: React.FC<EtmaenLogoProps> = ({
  size = 36,
  className = '',
  elevated = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `etm-bg-${uid}`;
  const glowId = `etm-glow-${uid}`;
  const rimId = `etm-rim-${uid}`;
  const crossId = `etm-cross-${uid}`;
  const arcAId = `etm-arca-${uid}`;
  const arcBId = `etm-arcb-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 select-none ${
        elevated
          ? 'drop-shadow-[0_6px_14px_rgba(11,79,92,0.24)] dark:drop-shadow-[0_6px_16px_rgba(0,0,0,0.48)]'
          : ''
      } ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#13847D" />
          <stop offset="52%" stopColor="#0C5D68" />
          <stop offset="100%" stopColor="#073342" />
        </linearGradient>

        <radialGradient
          id={glowId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(17 12) rotate(48) scale(44)"
        >
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#073342" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={rimId} x1="32" y1="1" x2="32" y2="63" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="38%" stopColor="#CCFBF1" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={crossId} x1="22" y1="20" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DFFCF8" />
        </linearGradient>

        <linearGradient id={arcAId} x1="13" y1="16" x2="44" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#99F6E4" stopOpacity="0.72" />
        </linearGradient>

        <linearGradient id={arcBId} x1="51" y1="27" x2="20" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#99F6E4" stopOpacity="0.76" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      {/* Sculpted Deep Clinical Jade-Teal Squircle */}
      <rect x="0.5" y="0.5" width="63" height="63" rx="17.5" fill={`url(#${bgId})`} />
      <rect x="0.5" y="0.5" width="63" height="63" rx="17.5" fill={`url(#${glowId})`} />
      <rect
        x="1.25"
        y="1.25"
        width="61.5"
        height="61.5"
        rx="16.75"
        stroke={`url(#${rimId})`}
        strokeWidth="1.2"
      />

      {/* Symmetrical Calligraphic Sanctuary Embrace Arcs */}
      <path
        d="M 13.16 37.05 A 19.5 19.5 0 0 1 43.18 16.03"
        stroke={`url(#${arcAId})`}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M 50.84 26.95 A 19.5 19.5 0 0 1 20.82 47.97"
        stroke={`url(#${arcBId})`}
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Luminous Calligraphic Mint Beacon Dot (upper-right opening) */}
      <circle cx="47.97" cy="20.82" r="2.75" fill="#5EEAD4" />

      {/* Center Pillowed Clinical Cross */}
      <rect x="28.25" y="21.5" width="7.5" height="21" rx="3.75" fill={`url(#${crossId})`} />
      <rect x="21.5" y="28.25" width="21" height="7.5" rx="3.75" fill={`url(#${crossId})`} />
    </svg>
  );
};
