import React from 'react';

export default function BrandLogo({
  variant = 'white',
  className = '',
}: {
  variant?: 'white' | 'dark';
  className?: string;
}) {
  const isWhite = variant === 'white';
  const titleColor = isWhite ? '#ffffff' : '#1b2430';
  const subtitleColor = isWhite ? 'rgba(255,255,255,0.78)' : '#4a6b9a';
  const strokeColor = isWhite ? '#ffffff' : '#4a6b9a';

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        lineHeight: 1.1,
        textDecoration: 'none',
      }}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="9"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeOpacity="0.85"
        />
        <path
          d="M12.2 10.5C9.8 10.5 8.5 12.6 8.8 15.6C9.2 19.6 10.7 25.5 12.8 25.5C14.2 25.5 14.9 21.8 18 21.8C21.1 21.8 21.8 25.5 23.2 25.5C25.3 25.5 26.8 19.6 27.2 15.6C27.5 12.6 26.2 10.5 23.8 10.5C21.6 10.5 19.9 11.7 18 11.7C16.1 11.7 14.4 10.5 12.2 10.5Z"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
        <span
          style={{
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: titleColor,
            whiteSpace: 'nowrap',
          }}
        >
          Dr. Jeinner Guerra
        </span>
        <span
          style={{
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: subtitleColor,
            marginTop: '2px',
            whiteSpace: 'nowrap',
          }}
        >
          Smile Design &amp; Veneers
        </span>
      </span>
    </span>
  );
}
