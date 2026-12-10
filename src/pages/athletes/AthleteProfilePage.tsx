import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Edit3,
  Trash2,
  Share2,
  Target,
  FileText,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useStride } from '../../context/StrideContext';
import { AthleteAvatar } from '../../components/ui/AthleteAvatar';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { MetricCard } from '../../components/ui/MetricCard';
import { Modal } from '../../components/ui/Modal';

type ProfileTab = 'overview' | 'fitness' | 'strength' | 'endurance' | 'recovery';

export const AthleteProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    athletes,
    goals,
    assessments,
    notes,
    teamName,
    addNote,
    updateNote,
    deleteNote,
    createGoal,
    shareAchievement,
  } = useStride();

  const athlete = athletes.find((a) => a.id === id) || athletes[0];
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [noteInput, setNoteInput] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [goalTitle, setGoalTitle] = useState('');
  const [goalTarget, setGoalTarget] = useState('100');
  const [goalUnit, setGoalUnit] = useState('pts');

  const athleteGoals = goals.filter((g) => g.athleteId === athlete.id);
  const athleteAssessments = assessments.filter((a) => a.athleteId === athlete.id);
  const athleteNotes = notes.filter((n) => n.athleteId === athlete.id);

  const sleepHours = `${Math.floor(athlete.sleepMinutes / 60)}h ${athlete.sleepMinutes % 60}m`;

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addNote(athlete.id, noteInput.trim());
    setNoteInput('');
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    createGoal({
      title: goalTitle.trim(),
      description: `Individual target for ${athlete.name}`,
      category: 'General',
      athleteId: athlete.id,
      athleteName: athlete.name,
      startValue: 75,
      targetValue: Number(goalTarget) || 100,
      currentValue: 80,
      unit: goalUnit || 'pts',
      dueDate: '2027-01-15',
    });
    setGoalTitle('');
    setGoalModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <button
        onClick={() => navigate('/app/athletes')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#858982] hover:text-[#20362F]"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to athlete directory
      </button>

      {/* Profile Header */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <AthleteAvatar name={athlete.name} size="xl" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold text-[#292D2B]">{athlete.name}</h1>
              <StatusBadge status={athlete.status} size="md" />
            </div>
            <p className="text-sm text-[#858982] mt-1">
              {athlete.position} · #{athlete.jerseyNumber} · Age {athlete.age} · {teamName}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              shareAchievement({
                athleteId: athlete.id,
                title: `${athlete.name} Readiness ${athlete.readiness}/100`,
                description: `Current fitness ${athlete.fitness}, strength ${athlete.strength}, recovery ${athlete.recovery}.`,
                metricBadge: `${athlete.readiness} Readiness`,
              });
              navigate('/app/team-feed');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F]"
          >
            <Share2 className="w-3.5 h-3.5" /> Share report
          </button>
          <button
            onClick={() => navigate('/app/reports')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#20362F] text-white text-xs font-medium hover:bg-[#172923]"
          >
            <FileText className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* 4 Main Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Readiness"
          value={athlete.readiness}
          unit="/ 100"
          delta={`${athlete.trendDelta >= 0 ? '+' : ''}${athlete.trendDelta}%`}
          deltaPositive={athlete.trendDelta >= 0}
          sparkline={athlete.history.map((h) => h.readiness)}
        />
        <MetricCard
          label="Fitness"
          value={athlete.fitness}
          unit="/ 100"
          delta={`VO2 ${athlete.vo2Max}`}
          sparkline={athlete.history.map((h) => h.fitness)}
        />
        <MetricCard
          label="Strength"
          value={athlete.strength}
          unit="/ 100"
          delta={`Squat ${athlete.squatKg} kg`}
          sparkline={athlete.history.map((h) => h.strength)}
        />
        <MetricCard
          label="Recovery"
          value={athlete.recovery}
          unit="/ 100"
          delta={`HRV ${athlete.hrv} ms`}
          sparkline={athlete.history.map((h) => h.recovery)}
        />
      </div>

      {/* Performance Tabs */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E7E6E0]">
          <div className="inline-flex flex-wrap p-1 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0] gap-1">
            {(['overview', 'fitness', 'strength', 'endurance', 'recovery'] as ProfileTab[]).map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  activeTab === t ? 'bg-[#20362F] text-white' : 'text-[#5A5E58] hover:text-[#292D2B]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[#858982]">
            Illustrative sample physiological data
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {activeTab === 'overview' && (
              <>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">VO2 Max Est.</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.vo2Max} ml/kg</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Resting HR</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.restingHr} bpm</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Back Squat</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.squatKg} kg</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Sleep</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{sleepHours}</p>
                </div>
              </>
            )}
            {activeTab === 'fitness' && (
              <>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">VO2 Max Est.</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.vo2Max}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Resting HR</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.restingHr} bpm</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Training Load</p>
                  <p className="text-xl font-semibold mt-1">{athlete.trainingLoad}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Fitness Score</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.fitness}/100</p>
                </div>
              </>
            )}
            {activeTab === 'strength' && (
              <>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Back Squat</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.squatKg} kg</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Bench Press</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.benchKg} kg</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Deadlift</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.deadliftKg} kg</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Vertical Jump</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.verticalJumpCm} cm</p>
                </div>
              </>
            )}
            {activeTab === 'endurance' && (
              <>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Weekly Distance</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.weeklyDistanceKm} km</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Average Pace</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.avgPaceMinKm} /km</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Sprint Count</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.sprintCount}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Endurance Score</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.endurance}/100</p>
                </div>
              </>
            )}
            {activeTab === 'recovery' && (
              <>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">HRV</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.hrv} ms</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Resting HR</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.restingHr} bpm</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Sleep Duration</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{sleepHours}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                  <p className="text-xs text-[#858982]">Recovery Score</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">{athlete.recovery}/100</p>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-7 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={athlete.history}>
                <defs>
                  <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#20362F" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#20362F" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
                <XAxis dataKey="date" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} domain={[50, 100]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey={activeTab === 'overview' ? 'readiness' : activeTab}
                  stroke="#20362F"
                  strokeWidth={2}
                  fill="url(#profGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Goals, History & Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Goals */}
        <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#292D2B]">
              Personal Goals
            </h2>
            <button
              onClick={() => setGoalModalOpen(true)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#20362F] hover:underline"
            >
              <Plus className="w-3.5 h-3.5" /> Add goal
            </button>
          </div>
          {athleteGoals.length === 0 ? (
            <p className="text-xs text-[#858982]">No individual goals assigned yet.</p>
          ) : (
            <div className="space-y-3">
              {athleteGoals.map((g) => {
                const pct = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
                return (
                  <div key={g.id} className="p-3 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#292D2B]">{g.title}</p>
                      <StatusBadge status={g.status} />
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-[#E7E6E0] overflow-hidden">
                      <div className="h-full bg-[#20362F]" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="mt-1 text-[11px] text-[#858982] tabular-nums">
                      {g.currentValue} / {g.targetValue} {g.unit} ({pct}%)
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Performance History */}
        <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#292D2B]">
            Performance History
          </h2>
          {athleteAssessments.length === 0 ? (
            <p className="text-xs text-[#858982]">Recent baseline assessments active.</p>
          ) : (
            <div className="space-y-3">
              {athleteAssessments.map((ass) => (
                <div key={ass.id} className="p-3 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#292D2B]">{ass.exercise}</p>
                    <p className="text-[11px] text-[#858982]">{ass.date}</p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-[#20362F]">
                    {ass.value} {ass.unit}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Coaching Notes */}
        <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#292D2B]">
            Coaching Notes
          </h2>
          <form onSubmit={handleAddNote} className="flex gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Add a coaching note..."
              className="flex-1 px-3 py-2 rounded-xl border border-[#E7E6E0] text-xs bg-[#F5F4EF]/50 focus:outline-none focus:border-[#20362F]"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-xl bg-[#20362F] text-white text-xs font-medium hover:bg-[#172923]"
            >
              Save
            </button>
          </form>

          <div className="space-y-2.5">
            {athleteNotes.map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                {editingNoteId === n.id ? (
                  <div className="space-y-2">
                    <textarea
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      rows={2}
                      className="w-full p-2 rounded-lg border border-[#E7E6E0] text-xs bg-white"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditingNoteId(null)}
                        className="text-xs text-[#858982]"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          updateNote(n.id, editingText);
                          setEditingNoteId(null);
                        }}
                        className="text-xs font-semibold text-[#20362F]"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-[#292D2B] leading-relaxed">{n.content}</p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-[#858982]">
                      <span>{n.author} · {n.updatedAt}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingNoteId(n.id);
                            setEditingText(n.content);
                          }}
                          aria-label="Edit note"
                          className="hover:text-[#20362F]"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => deleteNote(n.id)}
                          aria-label="Delete note"
                          className="hover:text-[#A65D4E]"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        title="Assign Personal Goal"
        subtitle={`Create a target for ${athlete.name}`}
      >
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Goal Title
            </label>
            <input
              required
              type="text"
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              placeholder="e.g. Reach 90 Readiness"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Target Value
              </label>
              <input
                type="number"
                value={goalTarget}
                onChange={(e) => setGoalTarget(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Unit
              </label>
              <input
                type="text"
                value={goalUnit}
                onChange={(e) => setGoalUnit(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setGoalModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium flex items-center gap-1.5"
            >
              <Target className="w-3.5 h-3.5" /> Assign goal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
