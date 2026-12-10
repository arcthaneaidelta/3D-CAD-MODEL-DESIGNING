import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStride } from '../../context/StrideContext';

export const InsightsPage: React.FC = () => {
  const { athletes } = useStride();
  const navigate = useNavigate();
  const [category, setCategory] = useState<'All' | 'Readiness' | 'Recovery' | 'Strength' | 'Endurance'>('All');

  const avgReadiness = Math.round(athletes.reduce((s, a) => s + a.readiness, 0) / athletes.length);
  const lowRecovery = athletes.filter((a) => a.recovery < 70).length;

  const insights = [
    {
      id: 'ins-1',
      category: 'Readiness',
      observation: `Team readiness averages ${avgReadiness}/100, up 6.2% over the previous training block.`,
      metric: `${avgReadiness} / 100`,
      period: 'Last 30 days',
      to: '/app/analytics',
    },
    {
      id: 'ins-2',
      category: 'Recovery',
      observation: `${lowRecovery} athletes are currently showing recovery scores below 70/100 and may benefit from reduced high-speed volume.`,
      metric: `${lowRecovery} athletes`,
      period: 'Overnight HRV & Sleep',
      to: '/app/recovery',
    },
    {
      id: 'ins-3',
      category: 'Strength',
      observation: 'Midfielders and Defenders have recorded the strongest lower-body squat progression this month.',
      metric: '+5.1% index',
      period: 'Current block',
      to: '/app/strength',
    },
    {
      id: 'ins-4',
      category: 'Endurance',
      observation: 'Squad repeat-sprint capacity and weekly running distance remain balanced within target thresholds.',
      metric: '37.8 km avg',
      period: 'Weekly average',
      to: '/app/endurance',
    },
  ].filter((i) => category === 'All' || i.category === category);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">
            See what the numbers are telling you.
          </h1>
          <p className="text-sm text-[#858982] mt-1">
            Automated observations derived from the current Northstar Athletics demo dataset
          </p>
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as typeof category)}
          className="text-xs font-medium bg-white border border-[#E7E6E0] rounded-xl px-3 py-2 self-start"
        >
          <option value="All">All categories</option>
          <option value="Readiness">Readiness</option>
          <option value="Recovery">Recovery</option>
          <option value="Strength">Strength</option>
          <option value="Endurance">Endurance</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {insights.map((ins) => (
          <div
            key={ins.id}
            className="bg-white border border-[#E7E6E0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#91A594] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#20362F]">
                  <Sparkles className="w-3.5 h-3.5" /> {ins.category}
                </span>
                <span className="text-xs text-[#858982]">{ins.period}</span>
              </div>
              <p className="mt-4 text-base font-medium text-[#292D2B] leading-relaxed">
                {ins.observation}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7E6E0] flex items-center justify-between">
              <span className="text-sm font-semibold tabular-nums text-[#20362F]">{ins.metric}</span>
              <button
                onClick={() => navigate(ins.to)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#20362F] hover:underline"
              >
                <span>View details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
