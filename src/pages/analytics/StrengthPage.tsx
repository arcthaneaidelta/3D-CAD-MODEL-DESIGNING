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

export const StrengthPage: React.FC = () => {
  const { athletes, assessments, recordAssessment } = useStride();
  const [modalOpen, setModalOpen] = useState(false);

  const [athleteId, setAthleteId] = useState(athletes[0]?.id || 'ath-1');
  const [exercise, setExercise] = useState('Back Squat');
  const [weight, setWeight] = useState('150');
  const [date, setDate] = useState('2026-12-10');

  const strengthAssessments = assessments.filter((a) => a.category === 'strength');
  const avgStrength = Math.round(athletes.reduce((s, a) => s + a.strength, 0) / athletes.length);

  const chartData = athletes.slice(0, 10).map((a) => ({
    name: a.name.split(' ')[0],
    squat: a.squatKg,
    deadlift: a.deadliftKg,
  }));

  const handleRecord = (e: React.FormEvent) => {
    e.preventDefault();
    recordAssessment({
      athleteId,
      category: 'strength',
      exercise,
      value: Number(weight) || 100,
      unit: exercise === 'Vertical Jump' ? 'cm' : 'kg',
      date,
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Strength development</h1>
          <p className="text-sm text-[#858982] mt-1">
            Track compound lifts, explosive power, and personal bests
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923] self-start"
        >
          <Plus className="w-4 h-4" /> Record assessment
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Team Strength Index" value={avgStrength} unit="/ 100" delta="+5.1%" />
        <MetricCard label="Strength Assessments" value={strengthAssessments.length} delta="This block" />
        <MetricCard label="Avg Back Squat" value={Math.round(athletes.reduce((s, a) => s + a.squatKg, 0) / athletes.length)} unit="kg" delta="+4.2 kg" />
        <MetricCard label="Squad Vertical Jump" value={Math.round(athletes.reduce((s, a) => s + a.verticalJumpCm, 0) / athletes.length)} unit="cm" delta="+1.8 cm" />
      </div>

      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
        <h2 className="text-base font-semibold text-[#292D2B] mb-1">Squat &amp; Deadlift Comparison</h2>
        <p className="text-xs text-[#858982] mb-6">Top 10 squad members (kg)</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
              <XAxis dataKey="name" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="squat" name="Back Squat (kg)" fill="#20362F" radius={[6, 6, 0, 0]} />
              <Bar dataKey="deadlift" name="Deadlift (kg)" fill="#91A594" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border border-[#E7E6E0] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E7E6E0]">
          <h2 className="text-base font-semibold text-[#292D2B]">Recent Strength Assessments</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E7E6E0] bg-[#F5F4EF]/50 text-[11px] font-semibold uppercase tracking-wider text-[#858982]">
                <th className="py-3 px-6">Athlete</th>
                <th className="py-3 px-4">Exercise</th>
                <th className="py-3 px-4">Result</th>
                <th className="py-3 px-4">Previous</th>
                <th className="py-3 px-6 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E6E0] text-sm">
              {strengthAssessments.map((s) => (
                <tr key={s.id} className="hover:bg-[#F5F4EF]/60">
                  <td className="py-3 px-6 font-medium text-[#292D2B]">{s.athleteName}</td>
                  <td className="py-3 px-4 text-[#5A5E58]">{s.exercise}</td>
                  <td className="py-3 px-4 font-semibold tabular-nums text-[#20362F]">
                    {s.value} {s.unit}
                  </td>
                  <td className="py-3 px-4 tabular-nums text-[#858982]">
                    {s.previousValue} {s.unit}
                  </td>
                  <td className="py-3 px-6 text-right text-xs text-[#858982]">{s.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Record Strength Assessment"
        subtitle="Updates athlete strength metrics and assessment history"
      >
        <form onSubmit={handleRecord} className="space-y-4">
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
                  {a.name} ({a.position})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Exercise
              </label>
              <select
                value={exercise}
                onChange={(e) => setExercise(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm bg-white"
              >
                <option value="Back Squat">Back Squat</option>
                <option value="Bench Press">Bench Press</option>
                <option value="Deadlift">Deadlift</option>
                <option value="Vertical Jump">Vertical Jump</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Result ({exercise === 'Vertical Jump' ? 'cm' : 'kg'})
              </label>
              <input
                type="number"
                required
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Assessment Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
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
              Save assessment
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
