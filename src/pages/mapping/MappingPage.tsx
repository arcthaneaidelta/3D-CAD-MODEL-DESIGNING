import { GitCompare, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { MatchRelationType } from '../../data/types';
import { useRigorStore } from '../../store/useRigorStore';

const RELATION_LABELS: Record<MatchRelationType, { label: string; color: string; badge: string }> = {
  direct: { label: 'Direct match', color: '#2F684E', badge: 'bg-[#EBF3EE] text-[#26543F] border-[#B9D2C4]' },
  partial: { label: 'Partial match', color: '#9C7B38', badge: 'bg-[#F6F1E4] text-[#745B29] border-[#DDD0B0]' },
  distributed: { label: 'Distributed match', color: '#3C6E8F', badge: 'bg-[#EAF0F4] text-[#2A536E] border-[#BDD0DD]' },
  no_counterpart: { label: 'No identifiable counterpart', color: '#8D4B4B', badge: 'bg-[#F5EBEB] text-[#733B3B] border-[#DABABA]' },
  requires_review: { label: 'Requires expert review', color: '#A96F58', badge: 'bg-[#F7ECE8] text-[#8B422E] border-[#DFBCB0]' },
};

export default function MappingPage() {
  const units = useRigorStore((s) => s.units);
  const unitMatches = useRigorStore((s) => s.unitMatches);
  const addUnitMatch = useRigorStore((s) => s.addUnitMatch);
  const updateUnitMatchStatus = useRigorStore((s) => s.updateUnitMatchStatus);

  const origUnits = useMemo(() => units.filter((u) => u.curriculumId === 'orig_rts'), [units]);
  const rrtsUnits = useMemo(() => units.filter((u) => u.curriculumId === 'rrts'), [units]);

  const [selectedOrig, setSelectedOrig] = useState<string>(origUnits[0]?.id ?? '');
  const [selectedRrts, setSelectedRrts] = useState<string>(rrtsUnits[0]?.id ?? '');
  const [relationType, setRelationType] = useState<MatchRelationType>('direct');
  const [confidence, setConfidence] = useState<'High' | 'Moderate' | 'Low'>('High');
  const [rationale, setRationale] = useState('');
  const [hoveredMatchId, setHoveredMatchId] = useState<string | null>(null);
  const [activeMatchId, setActiveMatchId] = useState<string>(unitMatches[0]?.id ?? '');

  const overviewStats = useMemo(() => {
    const matched = unitMatches.filter((m) => m.relationType === 'direct' || m.relationType === 'distributed').length;
    const partial = unitMatches.filter((m) => m.relationType === 'partial').length;
    const unmatched = unitMatches.filter((m) => m.relationType === 'no_counterpart').length;
    const review = unitMatches.filter((m) => m.status === 'Needs expert review' || m.relationType === 'requires_review').length;
    return {
      origCount: origUnits.length,
      rrtsCount: rrtsUnits.length,
      matched,
      partial,
      unmatched,
      review,
    };
  }, [origUnits.length, rrtsUnits.length, unitMatches]);

  const activeMatch = unitMatches.find((m) => m.id === activeMatchId) ?? unitMatches[0];

  const handleSaveMatch = () => {
    const o = origUnits.find((u) => u.id === selectedOrig);
    const r = rrtsUnits.find((u) => u.id === selectedRrts);
    addUnitMatch({
      originalUnitId: relationType === 'no_counterpart' ? null : selectedOrig || null,
      redesignedUnitId: selectedRrts || null,
      originalDocRef:
        relationType === 'no_counterpart'
          ? 'No direct counterpart in sampled PY24-25'
          : `${o?.code ?? 'Original'} (${o?.title ?? ''})`,
      redesignedDocRef: `${r?.code ?? 'Redesigned'} (${r?.title ?? ''})`,
      relationType,
      rationale:
        rationale.trim() ||
        `Documented ${RELATION_LABELS[relationType].label.toLowerCase()} relationship between ${o?.code ?? 'baseline'} and ${r?.code ?? 'RRTS'}.`,
      reviewer: 'Lead Reviewer (Demo)',
      confidence,
      status:
        relationType === 'requires_review' || relationType === 'partial'
          ? 'Needs expert review'
          : relationType === 'no_counterpart'
          ? 'Unmatched'
          : 'Verified',
    });
    setRationale('');
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E5E3DC] pb-5">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          CURRICULUM MAPPING STUDIO
        </span>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
          Unit Matching & Crosswalk Audit Trail
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#737A78]">
          Because Original Ready to Shine (regional and age-specific editions) differs structurally from Reimagined Ready to Shine (Units 00–12), unit matching is documented before rigor scoring begins.
        </p>
      </div>

      {/* 9.2 Mapping Overview */}
      <div className="grid grid-cols-2 gap-px border border-[#E5E3DC] bg-[#E5E3DC] sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Original units', val: overviewStats.origCount },
          { label: 'Redesigned units', val: overviewStats.rrtsCount },
          { label: 'Matched units', val: overviewStats.matched },
          { label: 'Partial matches', val: overviewStats.partial },
          { label: 'Unmatched units', val: overviewStats.unmatched },
          { label: 'Requiring review', val: overviewStats.review },
        ].map((item) => (
          <div key={item.label} className="bg-white p-3.5">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">{item.label}</span>
            <p className="mt-1 font-mono-data text-xl font-medium text-[#202C35]">{item.val}</p>
          </div>
        ))}
      </div>

      {/* 9.3 Interactive SVG Relationship Visualization */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E3DC] pb-4">
          <div>
            <h2 className="font-serif-editorial text-xl text-[#202C35]">
              Interactive Curriculum Crosswalk Diagram
            </h2>
            <p className="text-xs text-[#737A78]">
              Hover a line to highlight source and target units; click any curve to inspect its matching rationale.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px] font-mono-data">
            {Object.entries(RELATION_LABELS).map(([k, v]) => (
              <span key={k} className={`border px-2 py-0.5 ${v.badge}`}>
                {v.label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <div className="min-w-[680px] grid grid-cols-12 items-stretch gap-2 py-2">
            {/* Left Column: Original Units */}
            <div className="col-span-4 space-y-2.5">
              <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                READY TO SHINE · PY24-25
              </p>
              {origUnits.map((u) => {
                const hoveredMatch = unitMatches.find((m) => m.id === hoveredMatchId);
                const isHighlighted = hoveredMatch?.originalUnitId === u.id || selectedOrig === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedOrig(u.id)}
                    className={`w-full border p-2.5 text-left text-xs transition-colors ${
                      isHighlighted
                        ? 'border-[#202C35] bg-[#EFEEE8]'
                        : 'border-[#E5E3DC] bg-[#F6F5F0] hover:bg-white'
                    }`}
                  >
                    <span className="font-mono-data text-[10px] text-[#737A78]">{u.code} · {u.ageBand}</span>
                    <p className="font-medium text-[#202C35] truncate">{u.title}</p>
                  </button>
                );
              })}
            </div>

            {/* Center SVG Curves */}
            <div className="col-span-4 relative flex items-center">
              <svg viewBox="0 0 260 360" className="h-full w-full min-h-[340px]" aria-label="Unit matching relationship curves">
                {unitMatches.map((m, idx) => {
                  const oIdx = origUnits.findIndex((u) => u.id === m.originalUnitId);
                  const rIdx = rrtsUnits.findIndex((u) => u.id === m.redesignedUnitId);
                  const y1 = oIdx >= 0 ? 34 + oIdx * 54 : 330;
                  const y2 = rIdx >= 0 ? 34 + rIdx * 54 : 34 + (idx % 5) * 54;
                  const isActive = activeMatchId === m.id || hoveredMatchId === m.id;
                  const strokeColor = RELATION_LABELS[m.relationType].color;
                  return (
                    <g key={m.id}>
                      <path
                        d={`M 4 ${y1} C 110 ${y1}, 150 ${y2}, 256 ${y2}`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={isActive ? 3 : 1.75}
                        strokeDasharray={m.relationType === 'partial' || m.relationType === 'requires_review' ? '5 4' : undefined}
                        opacity={hoveredMatchId && hoveredMatchId !== m.id ? 0.25 : 0.9}
                        className="cursor-pointer transition-all"
                        onMouseEnter={() => setHoveredMatchId(m.id)}
                        onMouseLeave={() => setHoveredMatchId(null)}
                        onClick={() => setActiveMatchId(m.id)}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right Column: Redesigned Units */}
            <div className="col-span-4 space-y-2.5">
              <p className="font-mono-data text-[10px] uppercase text-[#829589]">
                REIMAGINED READY TO SHINE · PY25-26
              </p>
              {rrtsUnits.map((u) => {
                const hoveredMatch = unitMatches.find((m) => m.id === hoveredMatchId);
                const isHighlighted = hoveredMatch?.redesignedUnitId === u.id || selectedRrts === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedRrts(u.id)}
                    className={`w-full border p-2.5 text-left text-xs transition-colors ${
                      isHighlighted
                        ? 'border-[#202C35] bg-[#EBF3EE]'
                        : 'border-[#E5E3DC] bg-[#F6F5F0] hover:bg-white'
                    }`}
                  >
                    <span className="font-mono-data text-[10px] text-[#829589]">{u.code} · {u.ageBand}</span>
                    <p className="font-medium text-[#202C35] truncate">{u.title}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {activeMatch && (
          <div className="mt-4 border border-[#E5E3DC] bg-[#F6F5F0] p-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-data font-medium text-[#202C35]">
                Selected Match: {activeMatch.originalDocRef} ↔ {activeMatch.redesignedDocRef}
              </span>
              <span className={`border px-2 py-0.5 font-mono-data text-[10px] ${RELATION_LABELS[activeMatch.relationType].badge}`}>
                {RELATION_LABELS[activeMatch.relationType].label}
              </span>
            </div>
            <p className="mt-1.5 text-[#202C35]">{activeMatch.rationale}</p>
          </div>
        )}
      </section>

      {/* 9.1 Relationship Builder */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <div className="flex items-center gap-2">
          <GitCompare className="h-4 w-4 text-[#829589]" />
          <h2 className="font-serif-editorial text-xl text-[#202C35]">Connect & Document Unit Relationship</h2>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-xs font-medium text-[#202C35]">Original Unit (PY24-25)</label>
            <select
              value={selectedOrig}
              onChange={(e) => setSelectedOrig(e.target.value)}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
            >
              {origUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.code} — {u.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202C35]">Redesigned Unit (PY25-26)</label>
            <select
              value={selectedRrts}
              onChange={(e) => setSelectedRrts(e.target.value)}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
            >
              {rrtsUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.code} — {u.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202C35]">Relationship Type</label>
            <select
              value={relationType}
              onChange={(e) => setRelationType(e.target.value as MatchRelationType)}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
            >
              <option value="direct">Direct match</option>
              <option value="partial">Partial match</option>
              <option value="distributed">Distributed match</option>
              <option value="no_counterpart">No identifiable counterpart</option>
              <option value="requires_review">Requires expert review</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202C35]">Confidence</label>
            <select
              value={confidence}
              onChange={(e) => setConfidence(e.target.value as 'High' | 'Moderate' | 'Low')}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
            >
              <option value="High">High</option>
              <option value="Moderate">Moderate</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={rationale}
            onChange={(e) => setRationale(e.target.value)}
            placeholder="Document matching rationale (e.g., Core literacy routines align; phonics moved to small group)..."
            className="flex-1 border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2 text-xs text-[#202C35]"
          />
          <button
            type="button"
            onClick={handleSaveMatch}
            className="inline-flex items-center justify-center gap-1.5 bg-[#202C35] px-5 py-2 text-xs font-medium text-white hover:bg-[#31414D]"
          >
            <Plus className="h-3.5 w-3.5" />
            Save relationship
          </button>
        </div>
      </section>

      {/* 9.4 Matching Audit Trail Table */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <h2 className="font-serif-editorial text-xl text-[#202C35]">Matching Audit Trail</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-y border-[#E5E3DC] bg-[#F6F5F0] font-mono-data text-[10px] uppercase text-[#737A78]">
                <th className="px-3 py-2.5">Original Reference</th>
                <th className="px-3 py-2.5">Redesigned Reference</th>
                <th className="px-3 py-2.5">Type</th>
                <th className="px-3 py-2.5">Rationale</th>
                <th className="px-3 py-2.5">Confidence</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E3DC]">
              {unitMatches.map((m) => (
                <tr key={m.id} className="hover:bg-[#F6F5F0]/70">
                  <td className="px-3 py-3 text-[#202C35]">{m.originalDocRef}</td>
                  <td className="px-3 py-3 text-[#202C35]">{m.redesignedDocRef}</td>
                  <td className="px-3 py-3">
                    <span className={`inline-block border px-2 py-0.5 font-mono-data text-[10px] ${RELATION_LABELS[m.relationType].badge}`}>
                      {RELATION_LABELS[m.relationType].label}
                    </span>
                  </td>
                  <td className="px-3 py-3 max-w-xs text-[#737A78]">{m.rationale}</td>
                  <td className="px-3 py-3 font-mono-data">{m.confidence}</td>
                  <td className="px-3 py-3">
                    <select
                      aria-label={`Status for ${m.id}`}
                      value={m.status}
                      onChange={(e) =>
                        updateUnitMatchStatus(m.id, e.target.value as 'Verified' | 'Needs expert review' | 'Unmatched')
                      }
                      className="border border-[#E5E3DC] bg-[#F6F5F0] px-2 py-1 text-[11px]"
                    >
                      <option value="Verified">Verified</option>
                      <option value="Needs expert review">Needs expert review</option>
                      <option value="Unmatched">Unmatched</option>
                    </select>
                  </td>
                  <td className="px-3 py-3 font-mono-data text-[11px] text-[#737A78]">{m.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
