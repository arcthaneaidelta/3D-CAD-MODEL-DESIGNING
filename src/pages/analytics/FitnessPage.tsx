import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useStride } from '../../context/StrideContext';
import { MetricCard } from '../../components/ui/MetricCard';
import { AthleteAvatar } from '../../components/ui/AthleteAvatar';

export const FitnessPage: React.FC = () => {
  const { athletes } = useStride();
  const navigate = useNavigate();
  const [selectedMetric, setSelectedMetric] = useState<'fitness' | 'vo2Max' | 'restingHr'>('fitness');

  const avgFitness = Math.round(athletes.reduce((s, a) => s + a.fitness, 0) / athletes.length);
  const avgVo2 = (athletes.reduce((s, a) => s + a.vo2Max, 0) / athletes.length).toFixed(1);
  const avgRhr = Math.round(athletes.reduce((s, a) => s + a.restingHr, 0) / athletes.length);

  const chartData = useMemo(
    () =>
      athletes.slice(0, 12).map((a) => ({
        name: a.name.split(' ')[0],
        value: a[selectedMetric],
      })),
    [athletes, selectedMetric]
  );

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Fitness monitoring</h1>
          <p className="text-sm text-[#858982] mt-1">
            Aerobic capacity, resting heart rate, and training load · Sample demonstration data
          </p>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-xl bg-[#E7ECE6] text-[#20362F] font-medium self-start">
          Non-clinical demo metrics
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Team Fitness Avg"
          value={avgFitness}
          unit="/ 100"
          delta="+3.8%"
          onClick={() => setSelectedMetric('fitness')}
        />
        <MetricCard
          label="Est. VO2 Max"
          value={avgVo2}
          unit="ml/kg"
          delta="+1.4"
          onClick={() => setSelectedMetric('vo2Max')}
        />
        <MetricCard
          label="Avg Resting HR"
          value={avgRhr}
          unit="bpm"
          delta="-1.2 bpm"
          onClick={() => setSelectedMetric('restingHr')}
        />
        <MetricCard label="Training Load" value="Balanced" delta="Optimal" />
      </div>

      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-base font-semibold text-[#292D2B]">Squad Fitness Distribution</h2>
            <p className="text-xs text-[#858982]">Click a metric card above or switch below</p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0]">
            {[
              { id: 'fitness', label: 'Fitness' },
              { id: 'vo2Max', label: 'VO2 Max' },
              { id: 'restingHr', label: 'Resting HR' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMetric(m.id as typeof selectedMetric)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedMetric === m.id ? 'bg-[#20362F] text-white' : 'text-[#5A5E58]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
              <XAxis dataKey="name" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#20362F" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border border-[#E7E6E0] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E7E6E0]">
          <h2 className="text-base font-semibold text-[#292D2B]">Individual Fitness Breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E7E6E0] bg-[#F5F4EF]/50 text-[11px] font-semibold uppercase tracking-wider text-[#858982]">
                <th className="py-3 px-6">Athlete</th>
                <th className="py-3 px-4">Fitness</th>
                <th className="py-3 px-4">VO2 Max Est.</th>
                <th className="py-3 px-4">Resting HR</th>
                <th className="py-3 px-6">Training Load</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E6E0] text-sm">
              {athletes.slice(0, 10).map((a) => (
                <tr
                  key={a.id}
                  onClick={() => navigate(`/app/athletes/${a.id}`)}
                  className="hover:bg-[#F5F4EF]/60 cursor-pointer"
                >
                  <td className="py-3 px-6">
                    <div className="flex items-center gap-3">
                      <AthleteAvatar name={a.name} size="sm" />
                      <span className="font-medium text-[#292D2B]">{a.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold tabular-nums">{a.fitness}/100</td>
                  <td className="py-3 px-4 tabular-nums">{a.vo2Max} ml/kg</td>
                  <td className="py-3 px-4 tabular-nums">{a.restingHr} bpm</td>
                  <td className="py-3 px-6 text-[#5A5E58]">{a.trainingLoad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
