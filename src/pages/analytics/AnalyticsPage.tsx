import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useStride } from '../../context/StrideContext';
import { MetricCard } from '../../components/ui/MetricCard';

export const AnalyticsPage: React.FC = () => {
  const { athletes } = useStride();

  const multiSeries = useMemo(() => {
    const base = athletes[0]?.history || [];
    return base.map((pt, idx) => {
      const avg = (key: 'fitness' | 'strength' | 'endurance' | 'recovery') =>
        Math.round(
          athletes.reduce((s, a) => s + (a.history[idx]?.[key] || pt[key]), 0) / athletes.length
        );
      return {
        date: pt.date,
        fitness: avg('fitness'),
        strength: avg('strength'),
        endurance: avg('endurance'),
        recovery: avg('recovery'),
      };
    });
  }, [athletes]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Performance analytics</h1>
        <p className="text-sm text-[#858982] mt-1">
          Cross-pillar squad progression across fitness, strength, endurance, and recovery
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Composite Readiness" value={Math.round(athletes.reduce((s, a) => s + a.readiness, 0) / athletes.length)} unit="/ 100" delta="+6.2%" />
        <MetricCard label="Fitness Avg" value={Math.round(athletes.reduce((s, a) => s + a.fitness, 0) / athletes.length)} unit="/ 100" delta="+3.8%" />
        <MetricCard label="Strength Avg" value={Math.round(athletes.reduce((s, a) => s + a.strength, 0) / athletes.length)} unit="/ 100" delta="+5.1%" />
        <MetricCard label="Endurance Avg" value={Math.round(athletes.reduce((s, a) => s + a.endurance, 0) / athletes.length)} unit="/ 100" delta="+4.4%" />
      </div>

      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
        <h2 className="text-base font-semibold text-[#292D2B] mb-1">
          Multi-Pillar Squad Progression
        </h2>
        <p className="text-xs text-[#858982] mb-6">Last 30 days · Northstar Athletics</p>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={multiSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
              <XAxis dataKey="date" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} domain={[55, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="fitness" name="Fitness" stroke="#20362F" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="strength" name="Strength" stroke="#91A594" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="endurance" name="Endurance" stroke="#4E7A5B" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="recovery" name="Recovery" stroke="#B67F68" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
