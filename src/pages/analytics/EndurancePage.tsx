import React, { useState } from 'react';
import { Plus } from 'lucide-react';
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
import { Modal } from '../../components/ui/Modal';

export const EndurancePage: React.FC = () => {
  const { athletes, recordAssessment } = useStride();
  const [modalOpen, setModalOpen] = useState(false);
  const [athleteId, setAthleteId] = useState(athletes[0]?.id || 'ath-1');
  const [distance, setDistance] = useState('10.5');

  const avgDistance = (athletes.reduce((s, a) => s + a.weeklyDistanceKm, 0) / athletes.length).toFixed(1);
  const avgSprints = Math.round(athletes.reduce((s, a) => s + a.sprintCount, 0) / athletes.length);
  const avgEndurance = Math.round(athletes.reduce((s, a) => s + a.endurance, 0) / athletes.length);

  const chartData = athletes.slice(0, 10).map((a) => ({
    name: a.name.split(' ')[0],
    distance: a.weeklyDistanceKm,
    sprints: a.sprintCount,
  }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    recordAssessment({
      athleteId,
      category: 'endurance',
      exercise: 'Endurance Session',
      value: Number(distance) || 10,
      unit: 'km',
      date: '2026-12-10',
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">
            Endurance &amp; work capacity
          </h1>
          <p className="text-sm text-[#858982] mt-1">
            Weekly running distance, high-intensity efforts, and sprint distribution
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923] self-start"
        >
          <Plus className="w-4 h-4" /> Log endurance session
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Avg Weekly Distance" value={avgDistance} unit="km" delta="+3.2 km" />
        <MetricCard label="Avg Sprint Count" value={avgSprints} unit="efforts" delta="+6%" />
        <MetricCard label="Endurance Index" value={avgEndurance} unit="/ 100" delta="+4.4%" />
        <MetricCard label="Avg Tempo Pace" value="4:12" unit="/ km" delta="-4s" />
      </div>

      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
        <h2 className="text-base font-semibold text-[#292D2B] mb-1">Weekly Distance &amp; Sprints</h2>
        <p className="text-xs text-[#858982] mb-6">Squad comparison across top 10 active athletes</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
              <XAxis dataKey="name" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="distance" name="Distance (km)" fill="#20362F" radius={[6, 6, 0, 0]} />
              <Bar dataKey="sprints" name="Sprints" fill="#91A594" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Log Endurance Session"
        subtitle="Record a sample running session"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Athlete
            </label>
            <select
              value={athleteId}
              onChange={(e) => setAthleteId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm bg-white"
            >
              {athletes.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Distance (km)
            </label>
            <input
              type="number"
              step="0.1"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium"
            >
              Save session
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
