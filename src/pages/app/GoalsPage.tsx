import React, { useState } from 'react';
import { Plus, Target } from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { MetricCard } from '../../components/ui/MetricCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import type { Goal } from '../../types/stride';

export const GoalsPage: React.FC = () => {
  const { athletes, goals, createGoal, updateGoalProgress } = useStride();
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Goal['category']>('Strength');
  const [athleteId, setAthleteId] = useState('ath-1');
  const [startValue, setStartValue] = useState('135');
  const [targetValue, setTargetValue] = useState('150');
  const [unit, setUnit] = useState('kg');
  const [dueDate, setDueDate] = useState('2027-01-15');

  const activeGoals = goals.filter((g) => g.status === 'Active');
  const completedGoals = goals.filter((g) => g.status === 'Completed');

  const avgProgress = Math.round(
    goals.reduce((s, g) => s + Math.min(100, (g.currentValue / g.targetValue) * 100), 0) /
      (goals.length || 1)
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const athlete = athletes.find((a) => a.id === athleteId);
    createGoal({
      title: title.trim(),
      description: `Target for ${athlete ? athlete.name : 'First Team'}`,
      category,
      athleteId,
      athleteName: athlete ? athlete.name : 'First Team',
      startValue: Number(startValue) || 0,
      targetValue: Number(targetValue) || 100,
      currentValue: Number(startValue) || 0,
      unit: unit || 'pts',
      dueDate,
    });
    setTitle('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Goals &amp; development</h1>
          <p className="text-sm text-[#858982] mt-1">
            Assign measurable targets and track progression across the squad
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923] self-start"
        >
          <Plus className="w-4 h-4" /> Create goal
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Active Goals" value={activeGoals.length} delta="In progress" />
        <MetricCard label="Completed Goals" value={completedGoals.length} delta="Achieved" />
        <MetricCard label="Avg Progress" value={`${avgProgress}%`} delta="On track" />
        <MetricCard label="Total Tracked" value={goals.length} delta="Squad & individual" />
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#858982]">
          Active Goals ({activeGoals.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeGoals.map((g) => {
            const pct = Math.min(100, Math.max(0, Math.round((g.currentValue / g.targetValue) * 100)));
            return (
              <div key={g.id} className="bg-white border border-[#E7E6E0] rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#858982]">
                      {g.category} · {g.athleteName}
                    </span>
                    <h3 className="text-base font-semibold text-[#292D2B] mt-0.5">{g.title}</h3>
                  </div>
                  <StatusBadge status={g.status} />
                </div>

                <div className="h-2 rounded-full bg-[#F5F4EF] overflow-hidden">
                  <div className="h-full bg-[#20362F] transition-all duration-300" style={{ width: `${pct}%` }} />
                </div>

                <div className="flex items-center justify-between text-xs text-[#858982] tabular-nums">
                  <span>
                    Current: <strong className="text-[#292D2B]">{g.currentValue}</strong> / {g.targetValue} {g.unit} ({pct}%)
                  </span>
                  <span>Due {g.dueDate}</span>
                </div>

                <div className="pt-2 border-t border-[#E7E6E0] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#858982]">Update progress:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateGoalProgress(g.id, Number((g.currentValue + 2).toFixed(1)))}
                      className="px-2.5 py-1 rounded-lg bg-[#E7ECE6] text-[#20362F] text-xs font-semibold hover:bg-[#d7e2d5]"
                    >
                      +2 {g.unit}
                    </button>
                    <button
                      onClick={() => updateGoalProgress(g.id, g.targetValue)}
                      className="px-2.5 py-1 rounded-lg bg-[#20362F] text-white text-xs font-medium hover:bg-[#172923]"
                    >
                      Complete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#858982]">
            Completed Goals ({completedGoals.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {completedGoals.map((g) => (
              <div key={g.id} className="bg-white/70 border border-[#E7E6E0] rounded-2xl p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#858982]">{g.category} · {g.athleteName}</p>
                  <p className="text-sm font-semibold text-[#292D2B] mt-0.5">{g.title}</p>
                  <p className="text-xs text-[#4E7A5B] mt-1 tabular-nums">
                    Achieved {g.currentValue} {g.unit}
                  </p>
                </div>
                <StatusBadge status="Completed" />
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Performance Goal">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Goal Title
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Back Squat 155 kg"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Goal['category'])}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm bg-white"
              >
                <option value="Fitness">Fitness</option>
                <option value="Strength">Strength</option>
                <option value="Endurance">Endurance</option>
                <option value="Recovery">Recovery</option>
                <option value="General">General</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Assign To
              </label>
              <select
                value={athleteId}
                onChange={(e) => setAthleteId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm bg-white"
              >
                <option value="team">Entire First Team</option>
                {athletes.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Start
              </label>
              <input
                type="number"
                value={startValue}
                onChange={(e) => setStartValue(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Target
              </label>
              <input
                type="number"
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Unit
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Target Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" /> Create goal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
