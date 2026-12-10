import React from 'react';

/**
 * Shared hidden SVG optical definitions for Apple Liquid Glass specular sheen
 * and subtle ambient prismatic accents (zero layout footprint).
 */
export const LiquidGlassDefs: React.FC = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    className="pointer-events-none fixed w-0 h-0 overflow-hidden opacity-0"
  >
    <defs>
      <linearGradient id="etmaen-glass-rim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#818cf8" stopOpacity="0.4" />
      </linearGradient>
    </defs>
  </svg>
);
