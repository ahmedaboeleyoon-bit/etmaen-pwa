import React from 'react';

interface FrostSparklesProps {
  active: boolean;
}

const SPARKLES = [
  { left: '14%', bottom: '18%', delay: '0ms', size: 12, color: '#67e8f9' },
  { left: '28%', bottom: '28%', delay: '120ms', size: 15, color: '#ffffff' },
  { left: '44%', bottom: '12%', delay: '220ms', size: 11, color: '#bae6fd' },
  { left: '58%', bottom: '32%', delay: '80ms', size: 14, color: '#fde68a' },
  { left: '72%', bottom: '20%', delay: '180ms', size: 13, color: '#a5f3fc' },
  { left: '84%', bottom: '26%', delay: '260ms', size: 11, color: '#ffffff' },
  { left: '36%', bottom: '36%', delay: '320ms', size: 10, color: '#67e8f9' },
  { left: '66%', bottom: '14%', delay: '360ms', size: 12, color: '#e0f2fe' },
];

/**
 * Serene, gentle frost crystal sparkles for calm celebration & unlock moments.
 */
export const FrostSparkles: React.FC<FrostSparklesProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] z-20"
    >
      {SPARKLES.map((s, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          width={s.size}
          height={s.size}
          style={{
            left: s.left,
            bottom: s.bottom,
            animationDelay: s.delay,
          }}
          className="absolute opacity-0 animate-frost-float drop-shadow-[0_0_6px_rgba(103,232,249,0.75)]"
        >
          <path
            d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
            fill={s.color}
          />
        </svg>
      ))}
    </div>
  );
};
