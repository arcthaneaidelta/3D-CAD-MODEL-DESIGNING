import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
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

export const RecoveryPage: React.FC = () => {
  const { athletes } = useStride();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(athletes[6]?.id || athletes[0].id);

  const avgRecovery = Math.round(athletes.reduce((s, a) => s + a.recovery, 0) / athletes.length);
  const avgHrv = Math.round(athletes.reduce((s, a) => s + a.hrv, 0) / athletes.length);
  const avgRhr = Math.round(athletes.reduce((s, a) => s + a.restingHr, 0) / athletes.length);
  const avgSleepMin = Math.round(athletes.reduce((s, a) => s + a.sleepMinutes, 0) / athletes.length);
  const avgSleepStr = `${Math.floor(avgSleepMin / 60)}h ${avgSleepMin % 60}m`;

  const attentionAthletes = athletes.filter((a) => a.recovery < 70);
  const selectedAthlete = athletes.find((a) => a.id === selectedId) || athletes[0];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">
          Recovery is part of performance.
        </h1>
        <p className="text-sm text-[#858982] mt-1">
          Overnight HRV, resting heart rate, and sleep monitoring · Non-clinical demonstration data
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Team Recovery" value={avgRecovery} unit="/ 100" delta="+2.9%" />
        <MetricCard label="Average HRV" value={avgHrv} unit="ms" delta="+2 ms" />
        <MetricCard label="Avg Resting HR" value={avgRhr} unit="bpm" delta="-1 bpm" />
        <MetricCard label="Avg Sleep" value={avgSleepStr} delta={`${attentionAthletes.length} need attention`} deltaPositive={attentionAthletes.length <= 3} />
      </div>

      {/* Alerts + Selected Athlete Recovery Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#292D2B]">
            Recovery Watchlist ({attentionAthletes.length})
          </h2>
          <div className="space-y-2.5">
            {attentionAthletes.map((a) => (
              <button
                key={a.id}
                onClick={() => setSelectedId(a.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                  selectedId === a.id
                    ? 'bg-[#E7ECE6]/50 border-[#20362F]'
                    : 'bg-[#F5F4EF]/60 border-[#E7E6E0] hover:border-[#91A594]'
                }`}
              >
                <AlertCircle className="w-4 h-4 text-[#A65D4E] mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#292D2B]">{a.name}</p>
                    <span className="text-xs font-semibold tabular-nums text-[#A65D4E]">
                      {a.recovery}/100
                    </span>
                  </div>
                  <p className="text-xs text-[#858982] mt-0.5">
                    HRV {a.hrv} ms · RHR {a.restingHr} bpm · Sleep {Math.floor(a.sleepMinutes / 60)}h {a.sleepMinutes % 60}m
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E7E6E0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <AthleteAvatar name={selectedAthlete.name} size="md" />
              <div>
                <h2 className="text-base font-semibold text-[#292D2B]">{selectedAthlete.name}</h2>
                <p className="text-xs text-[#858982]">
                  Recovery trend · {selectedAthlete.position}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate(`/app/athletes/${selectedAthlete.id}`)}
              className="text-xs font-medium text-[#20362F] hover:underline"
            >
              Open full profile
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={selectedAthlete.history}>
                <defs>
                  <linearGradient id="recGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#B67F68" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#B67F68" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E6E0" vertical={false} />
                <XAxis dataKey="date" stroke="#858982" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#858982" fontSize={11} tickLine={false} axisLine={false} domain={[40, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="recovery" stroke="#B67F68" strokeWidth={2} fill="url(#recGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Athlete Recovery Table */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E7E6E0]">
          <h2 className="text-base font-semibold text-[#292D2B]">Squad Recovery Table</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E7E6E0] bg-[#F5F4EF]/50 text-[11px] font-semibold uppercase tracking-wider text-[#858982]">
                <th className="py-3 px-6">Athlete</th>
                <th className="py-3 px-4">Recovery</th>
                <th className="py-3 px-4">HRV</th>
                <th className="py-3 px-4">Resting HR</th>
                <th className="py-3 px-4">Sleep</th>
                <th className="py-3 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E6E0] text-sm">
              {athletes.slice(0, 12).map((a) => (
                <tr
                  key={a.id}
                  onClick={() => navigate(`/app/athletes/${a.id}`)}
                  className="hover:bg-[#F5F4EF]/60 cursor-pointer"
                >
                  <td className="py-3 px-6 font-medium text-[#292D2B]">{a.name}</td>
                  <td className="py-3 px-4 font-semibold tabular-nums">{a.recovery}/100</td>
                  <td className="py-3 px-4 tabular-nums">{a.hrv} ms</td>
                  <td className="py-3 px-4 tabular-nums">{a.restingHr} bpm</td>
                  <td className="py-3 px-4 tabular-nums">
                    {Math.floor(a.sleepMinutes / 60)}h {a.sleepMinutes % 60}m
                  </td>
                  <td className="py-3 px-6 text-right">
                    <StatusBadge status={a.status} />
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
