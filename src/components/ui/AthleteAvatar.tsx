import React from 'react';

interface AthleteAvatarProps {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const PALETTES = [
  'bg-[#20362F] text-[#F5F4EF]',
  'bg-[#E7ECE6] text-[#20362F]',
  'bg-[#E9E2D6] text-[#292D2B]',
  'bg-[#B67F68]/20 text-[#7A4B38]',
  'bg-[#91A594]/25 text-[#172923]',
];

export const AthleteAvatar: React.FC<AthleteAvatarProps> = ({ name, size = 'md', className = '' }) => {
  const parts = name.trim().split(/\s+/);
  const initials = parts.length >= 2 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : name.slice(0, 2);
  const hash = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const palette = PALETTES[hash % PALETTES.length];

  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
  }[size];

  return (
    <div
      className={`${sizeClasses} ${palette} rounded-full flex items-center justify-center font-semibold tracking-tight shrink-0 border border-black/5 ${className}`}
      aria-label={name}
    >
      {initials.toUpperCase()}
    </div>
  );
};
