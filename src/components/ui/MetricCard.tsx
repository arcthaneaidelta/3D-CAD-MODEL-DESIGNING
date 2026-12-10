import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  delta?: string;
  deltaPositive?: boolean;
  subtitle?: string;
  sparkline?: number[];
  onClick?: () => void;
  tooltip?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  unit,
  delta,
  deltaPositive = true,
  subtitle,
  sparkline,
  onClick,
  tooltip,
}) => {
  const renderSparkline = () => {
    if (!sparkline || sparkline.length < 2) return null;
    const min = Math.min(...sparkline);
    const max = Math.max(...sparkline);
    const range = max - min || 1;
    const width = 76;
    const height = 28;
    const points = sparkline
      .map((v, i) => {
        const x = (i / (sparkline.length - 1)) * width;
        const y = height - ((v - min) / range) * (height - 4) - 2;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

    return (
      <svg width={width} height={height} className="overflow-visible shrink-0" aria-hidden="true">
        <polyline
          fill="none"
          stroke={deltaPositive ? '#20362F' : '#B67F68'}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <div
      onClick={onClick}
      title={tooltip}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`bg-white border border-[#E7E6E0] rounded-2xl p-5 transition-all duration-200 ${
        onClick
          ? 'cursor-pointer hover:border-[#91A594] hover:shadow-sm active:scale-[0.995]'
          : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#858982]">
          {label}
        </span>
        {delta && (
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-medium tabular-nums ${
              deltaPositive ? 'text-[#4E7A5B]' : 'text-[#A65D4E]'
            }`}
          >
            {deltaPositive ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            {delta}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-semibold text-[#292D2B] tabular-nums tracking-tight">
              {value}
            </span>
            {unit && <span className="text-sm text-[#858982] font-medium">{unit}</span>}
          </div>
          {subtitle && <p className="text-xs text-[#858982] mt-1">{subtitle}</p>}
        </div>
        {renderSparkline()}
      </div>
    </div>
  );
};
