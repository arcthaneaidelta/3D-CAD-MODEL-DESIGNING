import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Plus, FileText, Target, UserPlus } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useStride } from '../../context/StrideContext';
import { MetricCard } from '../../components/ui/MetricCard';
import { Modal } from '../../components/ui/Modal';
import type { PositionGroup } from '../../types/stride';

const GROUPS: PositionGroup[] = ['Goalkeepers', 'Defenders', 'Midfielders', 'Forwards'];

export const TeamPage: React.FC = () => {
  const { teamName, season, athletes, addToast } = useStride();
  const navigate = useNavigate();

  const [compareMetric, setCompareMetric] = useState<'readiness' | 'fitness' | 'strength' | 'endurance' | 'recovery'>('readiness');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const groupStats = useMemo(() => {
    return GROUPS.map((group) => {
      const members = athletes.filter((a) => a.positionGroup === group);
      const count = members.length || 1;
      return {
        group,
        count: members.length,
        readiness: Math.round(members.reduce((s, a) => s + a.readiness, 0) / count),
        fitness: Math.round(members.reduce((s, a) => s + a.fitness, 0) / count),
        strength: Math.round(members.reduce((s, a) => s + a.strength, 0) / count),
        endurance: Math.round(members.reduce((s, a) => s + a.endurance, 0) / count),
        recovery: Math.round(members.reduce((s, a) => s + a.recovery, 0) / count),
      };
    });
  }, [athletes]);

  const squadAvg = (key: 'readiness' | 'fitness' | 'strength' | 'endurance' | 'recovery') =>
    Math.round(athletes.reduce((s, a) => s + a[key], 0) / (athletes.length || 1));

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Staff invitation sent (Demo)', `${inviteEmail} invited to ${teamName}.`);
    setInviteEmail('');
    setInviteOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858982]">
            {teamName}
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B] mt-1">
            First Team · Performance Overview
          </h1>
          <p className="text-sm text-[#858982] mt-1">
            {athletes.length} athletes · 3 coaching staff · Season {season}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setInviteOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F] transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5" /> Invite staff
          </button>
          <button
            onClick={() => navigate('/app/goals')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F] transition-colors"
          >
            <Target className="w-3.5 h-3.5" /> Group goal
          </button>
          <button
            onClick={() => navigate('/app/reports')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F] transition-colors"
          >
            <FileText className="w-3.5 h-3.5" /> Team report
          </button>
          <button
            onClick={() => navigate('/app/athletes')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#20362F] text-white text-xs font-medium hover:bg-[#172923] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add athlete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard label="Team Readiness" value={squadAvg('readiness')} unit="/100" delta="+6.2%" />
        <MetricCard label="Fitness Avg" value={squadAvg('fitness')} unit="/100" delta="+3.8%" />
        <MetricCard label="Strength Avg" value={squadAvg('strength')} unit="/100" delta="+5.1%" />
        <MetricCard label="Endurance Avg" value={squadAvg('endurance')} unit="/100" delta="+4.4%" />
        <MetricCard label="Recovery Avg" value={squadAvg('recovery')} unit="/100" delta="+2.9%" />
      </div>

      {/* Squad Distribution */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {groupStats.map((g) => (
          <div
            key={g.group}
            className="bg-white border border-[#E7E6E0] rounded-2xl p-5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#858982]">
                {g.group}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#20362F] bg-[#E7ECE6] px-2 py-0.5 rounded-full">
                <Users className="w-3 h-3" /> {g.count}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-semibold text-[#292D2B] tabular-nums">
                {g.readiness} <span className="text-xs font-normal text-[#858982]">readiness</span>
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-[#E7E6E0] text-xs">
                <div>
                  <p className="text-[#858982]">Fit</p>
                  <p className="font-semibold tabular-nums">{g.fitness}</p>
                </div>
                <div>
                  <p className="text-[#858982]">Str</p>
                  <p className="font-semibold tabular-nums">{g.strength}</p>
                </div>
                <div>
                  <p className="text-[#858982]">Rec</p>
                  <p className="font-semibold tabular-nums">{g.recovery}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Position Group Comparison Chart */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-base font-semibold text-[#292D2B]">Position Group Comparison</h2>
            <p className="text-xs text-[#858982]">Compare squad units across performance pillars</p>
          </div>
          <select
            value={compareMetric}
            onChange={(e) => setCompareMetric(e.target.value as typeof compareMetric)}
            className="text-xs font-medium bg-[#F5F4EF] border border-[#E7E6E0] rounded-xl px-3 py-2 text-[#292D2B]"
          >
            <option value="readiness">Readiness</option>
            <option value="fitness">Fitness</option>
            <option value="strength">Strength</option>
            <option value="endurance">Endurance</option>
            <option value="recovery">Recovery</option>
          </select>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={groupStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
              <XAxis dataKey="group" stroke="#858982" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#858982" fontSize={12} tickLine={false} axisLine={false} domain={[50, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey={compareMetric} name={compareMetric.toUpperCase()} fill="#20362F" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Modal
        isOpen={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Coaching Staff"
        subtitle="Simulated staff invitation for demo purposes"
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1.5">
              Staff Email
            </label>
            <input
              required
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="coach@northstar-athletics.demo"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E6E0] text-sm focus:outline-none focus:border-[#20362F]"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923]"
            >
              Send invite
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
