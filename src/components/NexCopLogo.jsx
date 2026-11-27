import React from 'react';

export function NexCopLogo({ variant = 'horizontal', size = 'md', className = '' }) {
  const src =
    variant === 'stacked'
      ? '/nexcop-logo-stacked.png'
      : variant === 'icon'
      ? '/nexcop-icon.png'
      : '/nexcop-logo-horizontal.png';

  return (
    <img
      src={src}
      alt="NexCop Healthcare Services"
      className={`nexcop-hd-logo nexcop-hd-logo--${variant} nexcop-hd-logo--${size} ${className}`}
      decoding="async"
    />
  );
}

export function EcgLine({ className = '' }) {
  return (
    <svg
      className={`ecg-line ${className}`}
      viewBox="0 0 1200 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 36 H160 L178 36 L190 24 L202 48 L216 8 L230 56 L242 36 H420 L438 36 L450 24 L462 48 L476 8 L490 56 L502 36 H700 L718 36 L730 24 L742 48 L756 8 L770 56 L782 36 H980 L998 36 L1010 24 L1022 48 L1036 8 L1050 56 L1062 36 H1200"
        stroke="url(#ecgGlow)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="ecgGlow" x1="0" y1="32" x2="1200" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#2DD4BF" stopOpacity="1" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
