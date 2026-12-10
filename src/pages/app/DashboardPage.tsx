import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  FileDown,
  Target,
  Watch,
  ClipboardCheck,
  Search,
  Share2,
  ArrowRight,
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
import { MetricCard } from '../../components/ui/MetricCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { AthleteAvatar } from '../../components/ui/AthleteAvatar';
import type { MetricCategory, ReadinessStatus } from '../../types/stride';

export const DashboardPage: React.FC = () => {
  const {
    role,
    dateRange,
    athletes,
    goals,
    activities,
    shareAchievement,
  } = useStride();
  const navigate = useNavigate();

  const [trendMetric, setTrendMetric] = useState<MetricCategory>('fitness');
  const [trendWindow, setTrendWindow] = useState<'7D' | '30D' | '90D'>('30D');
  const [statusFilter, setStatusFilter] = useState<ReadinessStatus | 'All'>('All');
  const [tableSearch, setTableSearch] = useState('');

  // Coach calculations
  const avgReadiness = useMemo(() => {
    const sum = athletes.reduce((acc, a) => acc + a.readiness, 0);
    return Math.round(sum / (athletes.length || 1));
  }, [athletes]);

  const readyCount = athletes.filter((a) => a.status === 'Ready').length;
  const monitorCount = athletes.filter((a) => a.status === 'Monitor').length;
  const recoveryNeededCount = athletes.filter((a) => a.status === 'Recovery needed').length;

  const teamTrendData = useMemo(() => {
    const base = athletes[0]?.history || [];
    const sliceCount = trendWindow === '7D' ? 5 : trendWindow === '30D' ? 9 : base.length;
    const sliced = base.slice(-sliceCount);
    return sliced.map((pt, idx) => {
      const avg = Math.round(
        athletes.reduce((sum, a) => {
          const histPt = a.history[a.history.length - sliceCount + idx] || pt;
          return sum + histPt[trendMetric];
        }, 0) / athletes.length
      );
      return { date: pt.date, value: avg };
    });
  }, [athletes, trendMetric, trendWindow]);

  const filteredAthletes = useMemo(() => {
    return athletes
      .filter((a) => {
        if (statusFilter !== 'All' && a.status !== statusFilter) return false;
        if (tableSearch.trim()) {
          const q = tableSearch.toLowerCase();
          return a.name.toLowerCase().includes(q) || a.position.toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => a.readiness - b.readiness)
      .slice(0, 7);
  }, [athletes, statusFilter, tableSearch]);

  // Athlete Role View (Jordan Bennett)
  const jordan = athletes.find((a) => a.id === 'ath-1') || athletes[0];
  const jordanGoals = goals.filter((g) => g.athleteId === jordan.id || g.athleteId === 'team');

  if (role === 'athlete') {
    return (
      <div className="space-y-6 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858982]">
              Good morning, {jordan.name.split(' ')[0]}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B] mt-1">
              Your performance, in focus.
            </h1>
            <p className="text-sm text-[#858982] mt-1">
              {jordan.position} · #{jordan.jerseyNumber} · {dateRange.toUpperCase()} view
            </p>
          </div>
          <button
            onClick={() => {
              shareAchievement({
                athleteId: jordan.id,
                title: `Readiness at ${jordan.readiness}/100`,
                description: `Feeling sharp after ${jordan.lastActivity.toLowerCase()}.`,
                metricBadge: `${jordan.readiness} Readiness`,
                type: 'Personal Best',
              });
              navigate('/app/team-feed');
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923] transition-colors self-start"
          >
            <Share2 className="w-4 h-4" />
            <span>Share progress</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Personal Readiness"
            value={jordan.readiness}
            unit="/ 100"
            delta={`+${jordan.trendDelta}%`}
            subtitle="Ready for full training"
            sparkline={jordan.history.map((h) => h.readiness)}
          />
          <MetricCard
            label="Fitness Score"
            value={jordan.fitness}
            unit="/ 100"
            delta={`VO2 ${jordan.vo2Max}`}
            subtitle="Aerobic capacity"
            sparkline={jordan.history.map((h) => h.fitness)}
            onClick={() => navigate('/app/fitness')}
          />
          <MetricCard
            label="Strength Index"
            value={jordan.strength}
            unit="/ 100"
            delta={`Squat ${jordan.squatKg} kg`}
            subtitle="Personal best active"
            sparkline={jordan.history.map((h) => h.strength)}
            onClick={() => navigate('/app/strength')}
          />
          <MetricCard
            label="Recovery Score"
            value={jordan.recovery}
            unit="/ 100"
            delta={`HRV ${jordan.hrv} ms`}
            subtitle={`RHR ${jordan.restingHr} bpm`}
            sparkline={jordan.history.map((h) => h.recovery)}
            onClick={() => navigate('/app/recovery')}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-[#E7E6E0] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-[#292D2B]">
                  My Performance Trend
                </h2>
                <p className="text-xs text-[#858982]">Readiness &amp; recovery progression</p>
              </div>
              <button
                onClick={() => navigate(`/app/athletes/${jordan.id}`)}
                className="text-xs font-medium text-[#20362F] hover:underline flex items-center gap-1"
              >
                Full profile <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={jordan.history}>
                  <defs>
                    <linearGradient id="athGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#20362F" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#20362F" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
                  <XAxis dataKey="date" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} domain={[60, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="readiness" stroke="#20362F" strokeWidth={2} fill="url(#athGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#292D2B]">
                My Active Goals
              </h2>
              <button
                onClick={() => navigate('/app/goals')}
                className="text-xs font-medium text-[#20362F] hover:underline"
              >
                Manage
              </button>
            </div>
            <div className="space-y-3">
              {jordanGoals.map((g) => {
                const pct = Math.min(100, Math.max(0, Math.round((g.currentValue / g.targetValue) * 100)));
                return (
                  <div key={g.id} className="p-3.5 rounded-xl bg-[#F5F4EF]/70 border border-[#E7E6E0]">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-[#292D2B]">{g.title}</p>
                      <StatusBadge status={g.status} />
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-[#E7E6E0] overflow-hidden">
                      <div className="h-full bg-[#20362F] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="mt-1.5 flex justify-between text-[11px] text-[#858982] tabular-nums">
                      <span>{g.currentValue} / {g.targetValue} {g.unit}</span>
                      <span>{pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // COACH DASHBOARD
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858982]">
            Good morning, Alex
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B] mt-1">
            Team overview
          </h1>
          <p className="text-sm text-[#858982] mt-1">
            Here&apos;s where your squad stands today · {dateRange === 'today' ? 'Today' : dateRange === '7d' ? 'Last 7 days' : dateRange === '30d' ? 'Last 30 days' : '2026–2027 Season'}.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate('/app/athletes')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add athlete
          </button>
          <button
            onClick={() => navigate('/app/strength')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F] transition-colors"
          >
            <ClipboardCheck className="w-3.5 h-3.5" /> Record assessment
          </button>
          <button
            onClick={() => navigate('/app/goals')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F] transition-colors"
          >
            <Target className="w-3.5 h-3.5" /> Create goal
          </button>
          <button
            onClick={() => navigate('/app/wearables')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E6E0] text-xs font-medium text-[#292D2B] hover:border-[#20362F] transition-colors"
          >
            <Watch className="w-3.5 h-3.5" /> Wearables
          </button>
          <button
            onClick={() => navigate('/app/reports')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#20362F] text-white text-xs font-medium hover:bg-[#172923] transition-colors"
          >
            <FileDown className="w-3.5 h-3.5" /> Export report
          </button>
        </div>
      </div>

      {/* 4 Key Performance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Team Readiness"
          value={avgReadiness}
          unit="/ 100"
          delta="+6.2%"
          deltaPositive
          subtitle="Compared to previous period"
          sparkline={[78, 79, 81, 80, 82, 83, avgReadiness]}
          onClick={() => navigate('/app/analytics')}
          tooltip="Composite squad readiness index"
        />
        <MetricCard
          label="Athletes Monitored"
          value={athletes.length}
          delta="22 active today"
          deltaPositive
          subtitle="First Team roster"
          sparkline={[22, 23, 23, 24, 24, 24]}
          onClick={() => navigate('/app/athletes')}
        />
        <MetricCard
          label="Recovery Status"
          value={`${readyCount} ready`}
          delta={`${monitorCount} attention · ${recoveryNeededCount} watch`}
          deltaPositive={recoveryNeededCount <= 2}
          subtitle="Overnight HRV & sleep"
          sparkline={[15, 16, 17, 16, 18, readyCount]}
          onClick={() => navigate('/app/recovery')}
        />
        <MetricCard
          label="Training Load"
          value="Balanced"
          delta="Optimal zone"
          deltaPositive
          subtitle="Illustrative target range"
          sparkline={[74, 76, 78, 77, 79, 80]}
          onClick={() => navigate('/app/fitness')}
        />
      </div>

      {/* Main Chart + Readiness Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-[#E7E6E0] rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#858982]">
                Team Performance Trend
              </h2>
              <p className="text-base font-semibold text-[#292D2B] capitalize mt-0.5">
                {trendMetric} progression
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex p-0.5 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0]">
                {(['fitness', 'strength', 'endurance', 'recovery'] as MetricCategory[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => setTrendMetric(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                      trendMetric === m
                        ? 'bg-[#20362F] text-white'
                        : 'text-[#5A5E58] hover:text-[#292D2B]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="inline-flex p-0.5 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0]">
                {(['7D', '30D', '90D'] as const).map((w) => (
                  <button
                    key={w}
                    onClick={() => setTrendWindow(w)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      trendWindow === w
                        ? 'bg-white text-[#20362F] shadow-xs'
                        : 'text-[#858982] hover:text-[#292D2B]'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={teamTrendData}>
                <defs>
                  <linearGradient id="teamTrendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#20362F" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#20362F" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
                <XAxis dataKey="date" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} domain={[55, 100]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#20362F"
                  strokeWidth={2.2}
                  fill="url(#teamTrendGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Readiness Distribution + Recent Activity */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#858982]">
              Readiness Distribution
            </h2>
            <p className="text-xs text-[#858982] mt-1">Click a segment to filter athletes below</p>

            {/* Segmented Bar */}
            <div className="mt-4 h-3 rounded-full overflow-hidden flex bg-[#F5F4EF]">
              <button
                onClick={() => setStatusFilter(statusFilter === 'Ready' ? 'All' : 'Ready')}
                style={{ width: `${(readyCount / athletes.length) * 100}%` }}
                className="bg-[#4E7A5B] hover:opacity-90 transition-opacity"
                title={`Ready: ${readyCount}`}
              />
              <button
                onClick={() => setStatusFilter(statusFilter === 'Monitor' ? 'All' : 'Monitor')}
                style={{ width: `${(monitorCount / athletes.length) * 100}%` }}
                className="bg-[#B8863B] hover:opacity-90 transition-opacity"
                title={`Monitor: ${monitorCount}`}
              />
              <button
                onClick={() =>
                  setStatusFilter(statusFilter === 'Recovery needed' ? 'All' : 'Recovery needed')
                }
                style={{ width: `${(recoveryNeededCount / athletes.length) * 100}%` }}
                className="bg-[#A65D4E] hover:opacity-90 transition-opacity"
                title={`Recovery needed: ${recoveryNeededCount}`}
              />
            </div>

            <div className="mt-4 space-y-2">
              {[
                { label: 'Ready' as ReadinessStatus, count: readyCount, color: 'bg-[#4E7A5B]' },
                { label: 'Monitor' as ReadinessStatus, count: monitorCount, color: 'bg-[#B8863B]' },
                { label: 'Recovery needed' as ReadinessStatus, count: recoveryNeededCount, color: 'bg-[#A65D4E]' },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => setStatusFilter(statusFilter === item.label ? 'All' : item.label)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                    statusFilter === item.label ? 'bg-[#E7ECE6] font-semibold' : 'hover:bg-[#F5F4EF]'
                  }`}
                >
                  <span className="flex items-center gap-2 text-[#292D2B]">
                    <span className={`w-2 h-2 rounded-full ${item.color}`} />
                    {item.label}
                  </span>
                  <span className="tabular-nums font-semibold text-[#292D2B]">{item.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#858982]">
                Recent Team Activity
              </h2>
              <button
                onClick={() => navigate('/app/team-feed')}
                className="text-xs font-medium text-[#20362F] hover:underline"
              >
                View feed
              </button>
            </div>
            <div className="space-y-3">
              {activities.slice(0, 3).map((act) => (
                <div key={act.id} className="flex items-start gap-3">
                  <AthleteAvatar name={act.athleteName} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#292D2B] truncate">{act.title}</p>
                    <p className="text-[11px] text-[#858982] truncate">
                      {act.athleteName} · {act.timestamp}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#E7ECE6] text-[#20362F] shrink-0">
                    {act.metricBadge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Athletes Requiring Attention Table */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E7E6E0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#292D2B]">
              Squad Readiness &amp; Attention
            </h2>
            <p className="text-xs text-[#858982]">
              Sorted by lowest readiness first · Click any athlete to open their profile
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#858982] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                placeholder="Filter athletes..."
                className="pl-8 pr-3 py-1.5 text-xs bg-[#F5F4EF] border border-[#E7E6E0] rounded-xl focus:outline-none focus:border-[#20362F]"
              />
            </div>
            <button
              onClick={() => navigate('/app/athletes')}
              className="text-xs font-medium text-[#20362F] hover:underline px-2"
            >
              View all ({athletes.length})
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E7E6E0] bg-[#F5F4EF]/50 text-[11px] font-semibold uppercase tracking-wider text-[#858982]">
                <th className="py-3 px-6">Athlete</th>
                <th className="py-3 px-4">Readiness</th>
                <th className="py-3 px-4">Recovery</th>
                <th className="py-3 px-4">Training Load</th>
                <th className="py-3 px-4 hidden md:table-cell">Last Activity</th>
                <th className="py-3 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E6E0] text-sm">
              {filteredAthletes.map((ath) => (
                <tr
                  key={ath.id}
                  onClick={() => navigate(`/app/athletes/${ath.id}`)}
                  className="hover:bg-[#F5F4EF]/60 cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-6">
                    <div className="flex items-center gap-3">
                      <AthleteAvatar name={ath.name} size="sm" />
                      <div>
                        <p className="font-medium text-[#292D2B]">{ath.name}</p>
                        <p className="text-xs text-[#858982]">{ath.position}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold tabular-nums text-[#292D2B]">
                    {ath.readiness} <span className="text-xs font-normal text-[#858982]">/100</span>
                  </td>
                  <td className="py-3.5 px-4 tabular-nums text-[#5A5E58]">
                    {ath.recovery} <span className="text-xs text-[#858982]">({ath.hrv} ms)</span>
                  </td>
                  <td className="py-3.5 px-4 text-[#5A5E58]">{ath.trainingLoad}</td>
                  <td className="py-3.5 px-4 text-xs text-[#858982] hidden md:table-cell">
                    {ath.lastActivity}
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <StatusBadge status={ath.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
