import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light' | 'compact';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-[#F7F6F1]' : 'text-[#24483F]';
  const accentColor = isLight ? '#DCCCB4' : '#B87962';
  const strokeColor = isLight ? '#F7F6F1' : '#24483F';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="28"
        height="22"
        viewBox="0 0 28 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 16C6.5 7 21.5 7 26 16"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M2 19H26"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="6" cy="19" r="1.5" fill={strokeColor} />
        <circle cx="22" cy="19" r="1.5" fill={strokeColor} />
      </svg>
      {variant !== 'compact' && (
        <span
          className={`font-sans font-bold tracking-[0.14em] text-base sm:text-lg ${textColor}`}
        >
          EUROBRIDGE
        </span>
      )}
    </span>
  );
};
