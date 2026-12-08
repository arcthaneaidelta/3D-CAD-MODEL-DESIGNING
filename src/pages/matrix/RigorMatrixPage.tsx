import { ArrowUpDown, ChevronDown, ChevronRight, Download, Search, Trash2 } from 'lucide-react';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ConfirmDialog } from '../../components/dialogs/ConfirmDialog';
import { EvidenceDrawer } from '../../components/evidence/EvidenceDrawer';
import { RatingBadge } from '../../components/ratings/RatingBadge';
import type { RigorDimensionId } from '../../data/types';
import { buildMatrixExportRows, downloadMatrixCsv } from '../../lib/export-csv';
import { downloadMatrixXlsx } from '../../lib/export-xlsx';
import { buildMatrixRows, type ConstructMatrixRow } from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';

type SortKey =
  | 'domain'
  | 'construct'
  | 'coverage'
  | 'cognitive_demand'
  | 'explicitness'
  | 'developmental_progression'
  | 'standards_alignment'
  | 'overall'
  | 'evidence'
  | 'status';

const DIMENSION_COLUMNS: { key: RigorDimensionId; label: string }[] = [
  { key: 'coverage', label: 'Coverage' },
  { key: 'cognitive_demand', label: 'Cognitive' },
  { key: 'explicitness', label: 'Explicitness' },
  { key: 'developmental_progression', label: 'Development' },
  { key: 'standards_alignment', label: 'Standards' },
];

export default function RigorMatrixPage() {
  const [searchParams] = useSearchParams();
  const constructs = useRigorStore((s) => s.constructs);
  const domains = useRigorStore((s) => s.domains);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const removeConstruct = useRigorStore((s) => s.removeConstruct);
  const logExportEvent = useRigorStore((s) => s.logExportEvent);
  const markDeliverableAction = useRigorStore((s) => s.markDeliverableAction);

  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState(searchParams.get('domain') ?? 'all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortKey, setSortKey] = useState<SortKey>('domain');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [drawerTarget, setDrawerTarget] = useState<{
    constructId: string;
    dimension: RigorDimensionId | null;
  } | null>(null);
  const [pendingDeleteConstructId, setPendingDeleteConstructId] = useState<string | null>(null);
  const [exportBusy, setExportBusy] = useState(false);

  useEffect(() => {
    const dom = searchParams.get('domain');
    if (dom) setDomainFilter(dom);
  }, [searchParams]);

  const allRows = useMemo(
    () => buildMatrixRows(constructs, domains, codingRecords, evidence),
    [constructs, domains, codingRecords, evidence]
  );

  const sortedRows = useMemo(() => {
    const filtered = allRows.filter((row) => {
      if (domainFilter !== 'all' && row.domain.id !== domainFilter) return false;
      if (ratingFilter !== 'all' && row.overallRating !== ratingFilter) return false;
      if (statusFilter !== 'all' && row.reviewStatus !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          row.construct.name.toLowerCase().includes(q) ||
          row.domain.name.toLowerCase().includes(q) ||
          row.construct.definition.toLowerCase().includes(q)
        );
      }
      return true;
    });

    const getVal = (r: ConstructMatrixRow): string | number => {
      switch (sortKey) {
        case 'domain':
          return r.domain.shortName;
        case 'construct':
          return r.construct.name;
        case 'overall':
          return r.overallRating;
        case 'evidence':
          return r.evidenceIds.length;
        case 'status':
          return r.reviewStatus;
        default:
          return r.dimensions[sortKey]?.rating ?? 'insufficient_evidence';
      }
    };

    return [...filtered].sort((a, b) => {
      const va = getVal(a);
      const vb = getVal(b);
      const cmp =
        typeof va === 'number' && typeof vb === 'number'
          ? va - vb
          : String(va).localeCompare(String(vb));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [allRows, domainFilter, ratingFilter, statusFilter, searchQuery, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExportCsv = () => {
    const rows = buildMatrixExportRows(codingRecords, constructs, domains, evidence);
    downloadMatrixCsv(rows);
    markDeliverableAction('rd-matrix', true);
    logExportEvent('Rigor Matrix CSV', `Exported ${rows.length} dimension rows to CSV.`);
  };

  const handleExportXlsx = async () => {
    setExportBusy(true);
    try {
      const rows = buildMatrixExportRows(codingRecords, constructs, domains, evidence);
      await downloadMatrixXlsx(rows);
      markDeliverableAction('rd-matrix', true);
      logExportEvent('Rigor Matrix XLSX', `Exported ${rows.length} dimension rows to Excel XLSX.`);
    } finally {
      setExportBusy(false);
    }
  };

  const SortHeader = ({ label, id }: { label: string; id: SortKey }) => (
    <th className="px-3 py-3 whitespace-nowrap">
      <button
        type="button"
        onClick={() => toggleSort(id)}
        className="inline-flex items-center gap-1 hover:text-[#202C35]"
      >
        <span>{label}</span>
        <ArrowUpDown className={`h-3 w-3 ${sortKey === id ? 'text-[#202C35]' : 'opacity-50'}`} />
      </button>
    </th>
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E5E3DC] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
            INTERACTIVE RIGOR COMPARISON MATRIX · DELIVERABLE 2 PROTOTYPE
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 border border-[#E5E3DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#202C35] hover:bg-[#EFEEE8]"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={handleExportXlsx}
              disabled={exportBusy}
              className="inline-flex items-center gap-1.5 bg-[#202C35] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#31414D] disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              {exportBusy ? 'Building XLSX...' : 'Export XLSX'}
            </button>
          </div>
        </div>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
          Domain & Construct Rigor Matrix
        </h1>
        <p className="mt-1 text-sm text-[#737A78]">
          Click any rating cell to open the side-drawer evidence trace, edit illustrative ratings, or review the conflict resolution rule.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="grid gap-3 border border-[#E5E3DC] bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#737A78]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search constructs or definitions..."
            aria-label="Search constructs"
            className="w-full border border-[#E5E3DC] bg-[#F6F5F0] py-2 pl-8 pr-3 text-xs"
          />
        </div>

        <select
          aria-label="Filter by domain"
          value={domainFilter}
          onChange={(e) => setDomainFilter(e.target.value)}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
        >
          <option value="all">All domains</option>
          {domains.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by overall rating"
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
        >
          <option value="all">All ratings</option>
          <option value="more_rigorous">More rigorous (MR)</option>
          <option value="less_rigorous">Less rigorous (LR)</option>
          <option value="no_change">No change (NC)</option>
          <option value="new">New (NEW)</option>
          <option value="removed">Removed (REM)</option>
          <option value="insufficient_evidence">Insufficient evidence (IE)</option>
        </select>

        <select
          aria-label="Filter by review status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
        >
          <option value="all">All review statuses</option>
          <option value="Approved">Approved</option>
          <option value="Pending review">Pending review</option>
          <option value="Needs evidence">Needs evidence</option>
          <option value="Disputed">Disputed</option>
        </select>
      </div>

      {/* Spreadsheet Table */}
      <div className="border border-[#E5E3DC] bg-white overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5E3DC] bg-[#F6F5F0] font-mono-data text-[10px] uppercase text-[#737A78]">
              <SortHeader label="Domain" id="domain" />
              <SortHeader label="Construct" id="construct" />
              {DIMENSION_COLUMNS.map((dim) => (
                <SortHeader key={dim.key} label={dim.label} id={dim.key} />
              ))}
              <SortHeader label="Overall Summary" id="overall" />
              <SortHeader label="Evidence" id="evidence" />
              <SortHeader label="Review Status" id="status" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E3DC]">
            {sortedRows.length === 0 ? (
              <tr>
                <td colSpan={10} className="p-8 text-center text-xs text-[#737A78]">
                  No constructs match your active filters. Reset filters to view all {constructs.length} constructs.
                </td>
              </tr>
            ) : (
              sortedRows.map((row) => (
                <Fragment key={row.construct.id}>
                  <tr className="hover:bg-[#F6F5F0]/75 transition-colors">
                    <td className="px-3 py-3 font-mono-data text-[11px] text-[#737A78] whitespace-nowrap">
                      {row.domain.shortName}
                    </td>
                    <td className="px-3 py-3 min-w-[200px]">
                      <button
                        type="button"
                        onClick={() => toggleExpand(row.construct.id)}
                        className="inline-flex items-center gap-1.5 text-left text-xs font-semibold text-[#202C35] hover:underline"
                      >
                        {expandedIds[row.construct.id] ? (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#737A78]" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#737A78]" />
                        )}
                        <span>{row.construct.name}</span>
                      </button>
                    </td>

                    {DIMENSION_COLUMNS.map((dim) => {
                      const rec = row.dimensions[dim.key];
                      return (
                        <td key={dim.key} className="px-3 py-3">
                          {rec ? (
                            <RatingBadge
                              rating={rec.rating}
                              compact
                              onClick={() =>
                                setDrawerTarget({
                                  constructId: row.construct.id,
                                  dimension: dim.key,
                                })
                              }
                            />
                          ) : (
                            <span className="text-xs text-[#737A78]">—</span>
                          )}
                        </td>
                      );
                    })}

                    <td className="px-3 py-3 whitespace-nowrap">
                      <RatingBadge
                        rating={row.overallRating}
                        onClick={() =>
                          setDrawerTarget({ constructId: row.construct.id, dimension: null })
                        }
                      />
                    </td>

                    <td className="px-3 py-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          setDrawerTarget({ constructId: row.construct.id, dimension: null })
                        }
                        className={`font-mono-data text-[11px] underline ${
                          row.hasValidEvidence ? 'text-[#202C35]' : 'text-[#8B422E]'
                        }`}
                      >
                        {row.evidenceIds.length} refs{!row.hasValidEvidence ? ' (!)' : ''}
                      </button>
                    </td>

                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-data text-[11px] text-[#737A78]">
                          {row.reviewStatus}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteConstructId(row.construct.id)}
                          className="p-1 text-[#737A78] hover:text-[#A96F58]"
                          title="Remove construct"
                          aria-label={`Remove construct ${row.construct.name}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </td>
                  </tr>

                  {expandedIds[row.construct.id] && (
                    <tr className="bg-[#EFEEE8]/45">
                      <td colSpan={10} className="px-5 py-4">
                        <div className="grid gap-4 md:grid-cols-2 text-xs">
                          <div>
                            <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                              Construct Definition & Age Scope
                            </p>
                            <p className="mt-1 text-[#202C35]">{row.construct.definition}</p>
                            <p className="mt-1 text-[#737A78]">{row.construct.targetAgeNote}</p>
                          </div>
                          <div>
                            <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                              Overall Conflict Rule & Summary
                            </p>
                            <p className="mt-1 text-[#202C35]">{row.conflictRuleExplanation}</p>
                            <button
                              type="button"
                              onClick={() =>
                                setDrawerTarget({
                                  constructId: row.construct.id,
                                  dimension: null,
                                })
                              }
                              className="mt-2 font-medium text-[#202C35] underline"
                            >
                              Open full evidence drawer →
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>

      <EvidenceDrawer
        constructId={drawerTarget?.constructId ?? null}
        focusDimension={drawerTarget?.dimension ?? null}
        onClose={() => setDrawerTarget(null)}
      />

      <ConfirmDialog
        open={pendingDeleteConstructId !== null}
        title="Remove construct from matrix?"
        description="This removes the selected construct and its coding rows from the active workspace. You can restore all seed constructs using Reset demo data."
        confirmLabel="Remove construct"
        onConfirm={() => {
          if (pendingDeleteConstructId) removeConstruct(pendingDeleteConstructId);
          setPendingDeleteConstructId(null);
        }}
        onCancel={() => setPendingDeleteConstructId(null)}
      />
    </div>
  );
}
