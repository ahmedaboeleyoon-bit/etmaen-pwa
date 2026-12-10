import React, { useId } from 'react';

interface SnowDriftProps {
  enabled: boolean;
  variant?: 'card' | 'dock';
  seed?: 0 | 1 | 2;
}

/**
 * Organic wavy SVG snow accumulation with soft frosted edge blending & delicate crystal glints.
 */
export const SnowDrift: React.FC<SnowDriftProps> = ({
  enabled,
  variant = 'card',
  seed = 0,
}) => {
  const uid = useId().replace(/:/g, '');
  if (!enabled) return null;

  if (variant === 'dock') {
    const dockGradId = `dockSnowGrad-${uid}`;
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-[9px] inset-x-6 h-[17px] overflow-visible z-20"
      >
        <svg
          viewBox="0 0 320 24"
          preserveAspectRatio="none"
          className="w-full h-full drop-shadow-[0_3px_6px_rgba(14,116,144,0.18)]"
        >
          <defs>
            <linearGradient id={dockGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#ecfeff" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          <path
            d="M4,16 C22,5 46,3 74,8 C98,12 120,4 154,5 C190,6 208,13 240,8 C266,4 294,4 316,15 C308,19 292,16 276,18 C256,20 242,15 218,17 C194,19 178,14 152,17 C128,20 108,15 82,18 C56,21 30,15 12,18 Z"
            fill={`url(#${dockGradId})`}
          />
          {/* Subtle crystalline micro-glints */}
          <circle cx="88" cy="10" r="1.4" fill="#ffffff" opacity="0.9" />
          <circle cx="164" cy="8" r="1.2" fill="#e0f2fe" opacity="0.85" />
          <circle cx="246" cy="9" r="1.3" fill="#ffffff" opacity="0.9" />
        </svg>
      </div>
    );
  }

  const paths = [
    'M10,16 C28,5 68,2 110,8 C146,13 178,3 226,6 C270,9 296,13 334,6 C358,2 378,6 390,16 C378,20 362,15 340,18 C316,21 292,16 264,18 C236,21 214,15 182,18 C150,21 122,15 92,18 C62,21 34,16 14,19 Z',
    'M12,16 C38,6 76,10 118,5 C160,1 200,11 246,7 C288,3 334,5 388,16 C374,19 352,15 326,18 C296,21 270,15 242,19 C210,22 182,15 148,18 C116,21 88,15 56,18 C34,20 20,16 12,16 Z',
    'M14,16 C42,4 90,6 134,10 C176,14 216,3 266,5 C306,8 346,4 386,15 C372,19 354,16 330,19 C302,21 278,15 246,18 C216,21 188,15 158,19 C128,21 96,15 66,18 C40,20 24,16 14,16 Z',
  ];

  const gradId = `cardSnowGrad-${seed}-${uid}`;
  const sheenId = `cardSnowSheen-${seed}-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-[8px] inset-x-5 h-[17px] overflow-visible z-20"
    >
      <svg
        viewBox="0 0 400 24"
        preserveAspectRatio="none"
        className="w-full h-full drop-shadow-[0_3px_6px_rgba(14,116,144,0.14)]"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#f0f9ff" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.10" />
          </linearGradient>
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={paths[seed]} fill={`url(#${gradId})`} />
        <path
          d={paths[seed]}
          fill="none"
          stroke={`url(#${sheenId})`}
          strokeWidth="0.9"
          opacity="0.75"
        />
        <circle cx={90 + seed * 32} cy="9" r="1.4" fill="#ffffff" opacity="0.85" />
        <circle cx={210 + seed * 18} cy="8" r="1.2" fill="#e0f2fe" opacity="0.8" />
        <circle cx={318 - seed * 24} cy="10" r="1.3" fill="#ffffff" opacity="0.85" />
      </svg>
    </div>
  );
};
