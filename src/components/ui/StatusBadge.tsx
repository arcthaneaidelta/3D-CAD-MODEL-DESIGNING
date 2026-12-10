import React from 'react';
import type { ReadinessStatus } from '../../types/stride';

interface StatusBadgeProps {
  status: ReadinessStatus | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
  let bg = 'bg-[#EBF2EC] text-[#3E684B] border-[#D2E2D5]';
  let dot = 'bg-[#4E7A5B]';

  if (status === 'Monitor' || status === 'High' || status === 'Elevated' || status === 'Moderate recovery') {
    bg = 'bg-[#F6EFE2] text-[#9A6D29] border-[#EAD9BC]';
    dot = 'bg-[#B8863B]';
  } else if (status === 'Recovery needed' || status === 'Needs attention') {
    bg = 'bg-[#F5EAE7] text-[#8F4A3C] border-[#E8CEC8]';
    dot = 'bg-[#A65D4E]';
  } else if (status === 'Low' || status === 'Inactive' || status === 'Completed') {
    bg = 'bg-[#EFEFE9] text-[#666A64] border-[#E0DFD8]';
    dot = 'bg-[#858982]';
  }

  const padding = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap ${bg} ${padding}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
};
