import type { RigorRating } from '../../data/types';

export const RATING_META: Record<
  RigorRating,
  {
    code: string;
    label: string;
    description: string;
    bg: string;
    text: string;
    border: string;
    dot: string;
  }
> = {
  more_rigorous: {
    code: 'MR',
    label: 'More rigorous',
    description: 'The redesigned curriculum demonstrates stronger evidence on the defined dimensions.',
    bg: 'bg-[#EBF3EE]',
    text: 'text-[#26543F]',
    border: 'border-[#B9D2C4]',
    dot: 'bg-[#2F684E]',
  },
  less_rigorous: {
    code: 'LR',
    label: 'Less rigorous',
    description: 'The redesigned curriculum demonstrates reduced evidence on the defined dimensions.',
    bg: 'bg-[#F7ECE8]',
    text: 'text-[#8B422E]',
    border: 'border-[#DFBCB0]',
    dot: 'bg-[#A96F58]',
  },
  no_change: {
    code: 'NC',
    label: 'No change',
    description: 'Available evidence indicates comparable expectations and instructional treatment.',
    bg: 'bg-[#EFEFEA]',
    text: 'text-[#434D54]',
    border: 'border-[#D4D2C9]',
    dot: 'bg-[#737A78]',
  },
  new: {
    code: 'NEW',
    label: 'New',
    description: 'A construct or content area appears in the redesigned curriculum without an identified counterpart.',
    bg: 'bg-[#EAF0F4]',
    text: 'text-[#2A536E]',
    border: 'border-[#BDD0DD]',
    dot: 'bg-[#3C6E8F]',
  },
  removed: {
    code: 'REM',
    label: 'Removed',
    description: 'Content present in the original curriculum has no identified counterpart in the redesigned curriculum.',
    bg: 'bg-[#F5EBEB]',
    text: 'text-[#733B3B]',
    border: 'border-[#DABABA]',
    dot: 'bg-[#8D4B4B]',
  },
  insufficient_evidence: {
    code: 'IE',
    label: 'Insufficient evidence',
    description: 'Incomplete or ambiguous comparison; held separate from No change.',
    bg: 'bg-[#F6F1E4]',
    text: 'text-[#745B29]',
    border: 'border-[#DDD0B0]',
    dot: 'bg-[#9C7B38]',
  },
};

interface RatingBadgeProps {
  rating: RigorRating;
  compact?: boolean;
  onClick?: () => void;
  title?: string;
}

export function RatingBadge({ rating, compact = false, onClick, title }: RatingBadgeProps) {
  const meta = RATING_META[rating];
  const baseClass = `inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs font-medium rounded-sm transition-colors ${meta.bg} ${meta.text} ${meta.border}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={title ?? `${meta.label}: Click to inspect evidence`}
        className={`${baseClass} hover:brightness-95 focus-visible:ring-2 focus-visible:ring-[#202C35]`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
        <span className="font-mono-data text-[11px]">{meta.code}</span>
        {!compact && <span>{meta.label}</span>}
      </button>
    );
  }

  return (
    <span className={baseClass} title={title ?? meta.label}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
      <span className="font-mono-data text-[11px]">{meta.code}</span>
      {!compact && <span>{meta.label}</span>}
    </span>
  );
}
