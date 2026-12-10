import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, LayoutGrid, List, ArrowRight, Users } from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { AthleteAvatar } from '../../components/ui/AthleteAvatar';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import type { PositionGroup, ReadinessStatus } from '../../types/stride';

export const AthletesPage: React.FC = () => {
  const { athletes, addAthlete } = useStride();
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [posFilter, setPosFilter] = useState<PositionGroup | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<ReadinessStatus | 'All'>('All');
  const [sortBy, setSortBy] = useState<'readiness-desc' | 'readiness-asc' | 'trend'>('readiness-desc');

  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPos, setNewPos] = useState('Central Midfielder');
  const [newGroup, setNewGroup] = useState<PositionGroup>('Midfielders');
  const [newAge, setNewAge] = useState('23');
  const [newJersey, setNewJersey] = useState('30');
  const [newEmail, setNewEmail] = useState('');

  const filtered = useMemo(() => {
    return athletes
      .filter((a) => {
        if (posFilter !== 'All' && a.positionGroup !== posFilter) return false;
        if (statusFilter !== 'All' && a.status !== statusFilter) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          return a.name.toLowerCase().includes(q) || a.position.toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'readiness-desc') return b.readiness - a.readiness;
        if (sortBy === 'readiness-asc') return a.readiness - b.readiness;
        return b.trendDelta - a.trendDelta;
      });
  }, [athletes, posFilter, statusFilter, search, sortBy]);

  const attentionCount = athletes.filter((a) => a.status !== 'Ready').length;

  const handleAddAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addAthlete({
      name: newName.trim(),
      position: newPos,
      positionGroup: newGroup,
      age: Number(newAge) || 23,
      jerseyNumber: Number(newJersey) || 30,
      email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '.')}@northstar-athletics.demo`,
      readiness: 84,
      fitness: 82,
      strength: 80,
      endurance: 83,
      recovery: 85,
      hrv: 66,
      restingHr: 54,
      sleepMinutes: 465,
      vo2Max: 58.5,
      trainingLoad: 'Optimal',
      status: 'Ready',
      squatKg: 140,
      benchKg: 90,
      deadliftKg: 170,
      verticalJumpCm: 60,
      weeklyDistanceKm: 38.0,
      sprintCount: 55,
      avgPaceMinKm: '4:15',
    });
    setNewName('');
    setNewEmail('');
    setAddOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Athlete directory</h1>
          <p className="text-sm text-[#858982] mt-1">
            Understand every athlete&apos;s development in one place · {athletes.length} total · {attentionCount} needing attention
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923] transition-colors self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add athlete</span>
        </button>
      </div>

      {/* Filters & Controls */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#858982] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or position..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#F5F4EF] border border-[#E7E6E0] rounded-xl focus:outline-none focus:border-[#20362F]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={posFilter}
            onChange={(e) => setPosFilter(e.target.value as PositionGroup | 'All')}
            className="text-xs font-medium bg-[#F5F4EF] border border-[#E7E6E0] rounded-xl px-3 py-2"
          >
            <option value="All">All positions</option>
            <option value="Goalkeepers">Goalkeepers</option>
            <option value="Defenders">Defenders</option>
            <option value="Midfielders">Midfielders</option>
            <option value="Forwards">Forwards</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ReadinessStatus | 'All')}
            className="text-xs font-medium bg-[#F5F4EF] border border-[#E7E6E0] rounded-xl px-3 py-2"
          >
            <option value="All">All statuses</option>
            <option value="Ready">Ready</option>
            <option value="Monitor">Monitor</option>
            <option value="Recovery needed">Recovery needed</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="text-xs font-medium bg-[#F5F4EF] border border-[#E7E6E0] rounded-xl px-3 py-2"
          >
            <option value="readiness-desc">Highest readiness</option>
            <option value="readiness-asc">Lowest readiness</option>
            <option value="trend">Best improvement</option>
          </select>

          <div className="inline-flex p-0.5 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-white text-[#20362F] shadow-xs' : 'text-[#858982]'}`}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-white text-[#20362F] shadow-xs' : 'text-[#858982]'}`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No athletes match your filters"
          description="Try clearing your search or adjusting the position and readiness filters."
          actionLabel="Reset filters"
          onAction={() => {
            setSearch('');
            setPosFilter('All');
            setStatusFilter('All');
          }}
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((ath) => (
            <div
              key={ath.id}
              onClick={() => navigate(`/app/athletes/${ath.id}`)}
              className="group bg-white border border-[#E7E6E0] rounded-2xl p-5 hover:border-[#20362F] hover:shadow-sm cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <AthleteAvatar name={ath.name} size="md" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#292D2B] truncate">{ath.name}</h3>
                    <p className="text-xs text-[#858982] truncate">
                      {ath.position} · #{ath.jerseyNumber}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#858982] group-hover:text-[#20362F] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#858982]">
                    Readiness
                  </p>
                  <p className="text-2xl font-semibold text-[#292D2B] tabular-nums">{ath.readiness}</p>
                </div>
                <StatusBadge status={ath.status} />
              </div>

              <div className="mt-4 pt-3 border-t border-[#E7E6E0] grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-[#858982]">Fitness</p>
                  <p className="font-semibold tabular-nums">{ath.fitness}</p>
                </div>
                <div>
                  <p className="text-[#858982]">Strength</p>
                  <p className="font-semibold tabular-nums">{ath.strength}</p>
                </div>
                <div>
                  <p className="text-[#858982]">Recovery</p>
                  <p className="font-semibold tabular-nums">{ath.recovery}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#E7E6E0] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E7E6E0] bg-[#F5F4EF]/50 text-[11px] font-semibold uppercase tracking-wider text-[#858982]">
                  <th className="py-3 px-6">Athlete</th>
                  <th className="py-3 px-4">Age</th>
                  <th className="py-3 px-4">Readiness</th>
                  <th className="py-3 px-4">Fitness</th>
                  <th className="py-3 px-4">Strength</th>
                  <th className="py-3 px-4">Recovery</th>
                  <th className="py-3 px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E6E0] text-sm">
                {filtered.map((ath) => (
                  <tr
                    key={ath.id}
                    onClick={() => navigate(`/app/athletes/${ath.id}`)}
                    className="hover:bg-[#F5F4EF]/60 cursor-pointer"
                  >
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <AthleteAvatar name={ath.name} size="sm" />
                        <div>
                          <p className="font-medium text-[#292D2B]">{ath.name}</p>
                          <p className="text-xs text-[#858982]">{ath.position}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 tabular-nums text-[#5A5E58]">{ath.age}</td>
                    <td className="py-3 px-4 font-semibold tabular-nums">{ath.readiness}</td>
                    <td className="py-3 px-4 tabular-nums">{ath.fitness}</td>
                    <td className="py-3 px-4 tabular-nums">{ath.strength}</td>
                    <td className="py-3 px-4 tabular-nums">{ath.recovery}</td>
                    <td className="py-3 px-6 text-right">
                      <StatusBadge status={ath.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Athlete Modal */}
      <Modal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Athlete"
        subtitle="Add a new athlete record to the local demo squad"
      >
        <form onSubmit={handleAddAthlete} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Full Name
            </label>
            <input
              required
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Julian Silva"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm focus:outline-none focus:border-[#20362F]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Position Group
              </label>
              <select
                value={newGroup}
                onChange={(e) => setNewGroup(e.target.value as PositionGroup)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm bg-white"
              >
                <option value="Goalkeepers">Goalkeepers</option>
                <option value="Defenders">Defenders</option>
                <option value="Midfielders">Midfielders</option>
                <option value="Forwards">Forwards</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Specific Position
              </label>
              <input
                type="text"
                value={newPos}
                onChange={(e) => setNewPos(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Age
              </label>
              <input
                type="number"
                min={16}
                max={45}
                value={newAge}
                onChange={(e) => setNewAge(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Jersey Number
              </label>
              <input
                type="number"
                min={1}
                max={99}
                value={newJersey}
                onChange={(e) => setNewJersey(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Email (Optional)
            </label>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="athlete@northstar-athletics.demo"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923]"
            >
              Add athlete
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
