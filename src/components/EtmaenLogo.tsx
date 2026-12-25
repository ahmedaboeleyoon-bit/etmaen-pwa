import React from 'react';

interface EtmaenLogoProps {
  size?: number;
  className?: string;
  /** Optional subtle ambient halo shadow around the emblem */
  elevated?: boolean;
}

/**
 * Studio-crafted Etmaen (اِطْمَئِنّ) brand emblem:
 * Sculpted satin oceanic-teal squircle cradling interlocking pearl-white
 * stethoscope-sanctuary ribbons and a calm luminous seafoam-mint orb.
 */
export const EtmaenLogo: React.FC<EtmaenLogoProps> = ({
  size = 38,
  className = '',
  elevated = true,
}) => {
  return (
    <span
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center shrink-0 select-none rounded-[26%] overflow-hidden ring-1 ring-inset ring-white/30 dark:ring-white/15 ${
        elevated
          ? 'shadow-[0_6px_16px_-4px_rgba(6,43,56,0.34)] dark:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.62)]'
          : ''
      } ${className}`}
    >
      <img
        src="/icons/etmaen-mark.png"
        alt=""
        width={size}
        height={size}
        decoding="async"
        draggable={false}
        className="w-full h-full object-cover block"
      />
    </span>
  );
};
