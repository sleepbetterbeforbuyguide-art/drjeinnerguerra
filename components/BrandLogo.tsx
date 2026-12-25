import React from 'react';

export default function BrandLogo({
  variant = 'white',
  className = '',
  width = 205,
}: {
  variant?: 'white' | 'dark';
  className?: string;
  width?: number;
}) {
  const src =
    variant === 'white'
      ? '/images/brand-logo-white.png'
      : '/images/brand-logo-dark.png';

  return (
    <img
      src={src}
      alt="Dr. Jeinner Guerra — Smile Design & Veneers"
      width={width}
      height={Math.round(width * (92 / 410))}
      className={className}
      style={{
        width: `min(${width}px, 48vw)`,
        maxWidth: 'none',
        height: 'auto',
        display: 'block',
      }}
    />
  );
}
