import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', size = 'md' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#20362F]';
  const boxBg = variant === 'light' ? 'bg-white/15 border-white/20' : 'bg-[#20362F] border-[#20362F]';
  const strokeColor = '#F5F4EF';
  const dotColor = '#91A594';

  const dimensions = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className={`${dimensions} ${boxBg} rounded-lg border flex items-center justify-center shrink-0`}>
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
          <path
            d="M4 17C8 17 10 7 14 7C18 7 19 13 21 10"
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="21" cy="10" r="2" fill={dotColor} />
        </svg>
      </div>
      <span className={`font-semibold tracking-[0.14em] uppercase ${textSize} ${textColor}`} style={{ fontFamily: 'var(--font-display)' }}>
        STRIDE
      </span>
    </div>
  );
};
