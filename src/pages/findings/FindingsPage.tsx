import { ChevronDown, ChevronRight, Edit3 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { RatingBadge } from '../../components/ratings/RatingBadge';
import type { Finding } from '../../data/types';
import { buildMatrixRows, computeRigorDistribution } from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';

export default function FindingsPage() {
  const findings = useRigorStore((s) => s.findings);
  const domains = useRigorStore((s) => s.domains);
  const constructs = useRigorStore((s) => s.constructs);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const updateFinding = useRigorStore((s) => s.updateFinding);

  const [expandedDomain, setExpandedDomain] = useState<string | null>(domains[0]?.id ?? null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editSummary, setEditSummary] = useState('');
  const [editLimitations, setEditLimitations] = useState('');

  const matrixRows = useMemo(
    () => buildMatrixRows(constructs, domains, codingRecords, evidence),
    [constructs, domains, codingRecords, evidence]
  );
  const dist = useMemo(() => computeRigorDistribution(matrixRows), [matrixRows]);

  const domainBarData = useMemo(
    () =>
      domains.map((d) => {
        const rows = matrixRows.filter((r) => r.domain.id === d.id);
        return {
          domain: d.shortName,
          MR: rows.filter((r) => r.overallRating === 'more_rigorous').length,
          LR: rows.filter((r) => r.overallRating === 'less_rigorous').length,
          NC: rows.filter((r) => r.overallRating === 'no_change').length,
        };
      }),
    [domains, matrixRows]
  );

  const categories: { key: Finding['category']; title: string }[] = [
    { key: 'increased', title: 'Where rigor increased' },
    { key: 'decreased', title: 'Where rigor decreased' },
    { key: 'unchanged', title: 'Where rigor remained unchanged' },
    { key: 'new', title: 'New content' },
    { key: 'removed', title: 'Removed content' },
    { key: 'insufficient_evidence', title: 'Areas with insufficient evidence' },
  ];

  return (
    <div className="space-y-8">
      {/* Editorial Publication Header */}
      <div className="border-b border-[#E5E3DC] pb-6">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          FINDINGS & INSIGHTS · ILLUSTRATIVE RESEARCH SYNTHESIS
        </span>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35] sm:text-4xl">
          What changed across the curriculum?
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#737A78]">
          All findings below are illustrative demonstration syntheses derived from the local mock dataset and linked evidence records. They do not represent actual Acelero curriculum conclusions.
        </p>
      </div>

      {/* 16.4 Findings Visualization */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border border-[#E5E3DC] bg-white p-6">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">
            Construct-Level Change Distribution
          </h2>
          <div className="mt-4 h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dist}>
                <XAxis dataKey="short" tick={{ fontSize: 11, fill: '#202C35' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#737A78' }} />
                <Tooltip contentStyle={{ border: '1px solid #E5E3DC', borderRadius: 0, fontSize: 12 }} />
                <Bar dataKey="count" barSize={28}>
                  {dist.map((d) => (
                    <Cell
                      key={d.key}
                      fill={
                        d.key === 'more_rigorous'
                          ? '#2F684E'
                          : d.key === 'less_rigorous'
                          ? '#A96F58'
                          : d.key === 'new'
                          ? '#3C6E8F'
                          : '#737A78'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="sr-only">
            Distribution of constructs: {dist.map((d) => `${d.label}: ${d.count}`).join(', ')}.
          </p>
        </section>

        <section className="border border-[#E5E3DC] bg-white p-6">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">
            Domain Comparison Bars (MR vs. LR vs. NC)
          </h2>
          <div className="mt-4 h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainBarData}>
                <XAxis dataKey="domain" tick={{ fontSize: 11, fill: '#202C35' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#737A78' }} />
                <Tooltip contentStyle={{ border: '1px solid #E5E3DC', borderRadius: 0, fontSize: 12 }} />
                <Bar dataKey="MR" fill="#2F684E" />
                <Bar dataKey="LR" fill="#A96F58" />
                <Bar dataKey="NC" fill="#C5B9A5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="sr-only">
            Domain counts: {domainBarData.map((d) => `${d.domain}: MR ${d.MR}, LR ${d.LR}, NC ${d.NC}`).join('; ')}.
          </p>
        </section>
      </div>

      {/* 16.1 Executive Findings */}
      <section className="space-y-4">
        <h2 className="font-serif-editorial text-2xl text-[#202C35]">Executive Findings by Category</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((cat) => {
            const catFindings = findings.filter((f) => f.category === cat.key);
            return (
              <div key={cat.key} className="border border-[#E5E3DC] bg-white p-5">
                <span className="font-mono-data text-[10px] uppercase text-[#829589]">{cat.title}</span>
                {catFindings.length === 0 ? (
                  <p className="mt-2 text-xs italic text-[#737A78]">
                    See Added & Removed Content Explorer for itemized examples in this category.
                  </p>
                ) : (
                  <div className="mt-2 space-y-3">
                    {catFindings.map((f) => (
                      <div key={f.id} className="border-t border-[#E5E3DC] pt-3 first:border-t-0 first:pt-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif-editorial text-lg text-[#202C35]">{f.title}</h3>
                          <select
                            aria-label={`Publication status for ${f.title}`}
                            value={f.publicationStatus}
                            onChange={(e) =>
                              updateFinding(f.id, {
                                publicationStatus: e.target.value as Finding['publicationStatus'],
                              })
                            }
                            className="border border-[#E5E3DC] bg-[#F6F5F0] px-2 py-0.5 text-[11px]"
                          >
                            <option value="Draft">Draft</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Approved">Approved</option>
                          </select>
                        </div>

                        {editingId === f.id ? (
                          <div className="mt-2 space-y-2">
                            <textarea
                              rows={3}
                              value={editSummary}
                              onChange={(e) => setEditSummary(e.target.value)}
                              className="w-full border border-[#E5E3DC] bg-[#F6F5F0] p-2 text-xs"
                            />
                            <input
                              type="text"
                              value={editLimitations}
                              onChange={(e) => setEditLimitations(e.target.value)}
                              placeholder="Limitation note..."
                              className="w-full border border-[#E5E3DC] bg-[#F6F5F0] p-2 text-xs"
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  updateFinding(f.id, {
                                    summary: editSummary,
                                    limitations: editLimitations,
                                  });
                                  setEditingId(null);
                                }}
                                className="bg-[#202C35] px-3 py-1 text-xs text-white"
                              >
                                Save Finding
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="border border-[#E5E3DC] px-3 py-1 text-xs"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#737A78]">{f.summary}</p>
                            <p className="mt-2 font-mono-data text-[10px] text-[#737A78]">
                              Evidence: {f.supportingEvidenceIds.join(', ')} · Limitation: {f.limitations}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(f.id);
                                setEditSummary(f.summary);
                                setEditLimitations(f.limitations);
                              }}
                              className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#202C35] underline"
                            >
                              <Edit3 className="h-3 w-3" /> Edit finding & limitation
                            </button>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 16.2 Domain-Level Expandable Research Summaries */}
      <section className="space-y-3">
        <div>
          <h2 className="font-serif-editorial text-2xl text-[#202C35]">
            Illustrative Domain-Level Research Summaries
          </h2>
          <p className="text-xs text-[#737A78]">
            Prototype domain examples; definitive taxonomy in a live engagement is confirmed against supplied curriculum materials.
          </p>
        </div>

        {domains.map((dom) => {
          const isOpen = expandedDomain === dom.id;
          const domRows = matrixRows.filter((r) => r.domain.id === dom.id);
          const domFindings = findings.filter((f) => f.domainId === dom.id);
          return (
            <div key={dom.id} className="border border-[#E5E3DC] bg-white">
              <button
                type="button"
                onClick={() => setExpandedDomain(isOpen ? null : dom.id)}
                className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[#F6F5F0]"
              >
                <div className="flex items-center gap-2.5">
                  {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  <h3 className="font-serif-editorial text-xl text-[#202C35]">{dom.name}</h3>
                </div>
                <span className="font-mono-data text-xs text-[#737A78]">{domRows.length} constructs</span>
              </button>

              {isOpen && (
                <div className="border-t border-[#E5E3DC] bg-[#F6F5F0]/50 p-5 space-y-4 text-xs">
                  <div>
                    <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                      1. Key Constructs & Changes in Rigor
                    </p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {domRows.map((r) => (
                        <div key={r.construct.id} className="flex items-center justify-between border border-[#E5E3DC] bg-white p-2.5">
                          <span className="font-medium text-[#202C35]">{r.construct.name}</span>
                          <RatingBadge rating={r.overallRating} compact />
                        </div>
                      ))}
                    </div>
                  </div>

                  {domFindings.map((df) => (
                    <div key={df.id} className="grid gap-3 border border-[#E5E3DC] bg-white p-4 md:grid-cols-2">
                      <div>
                        <p className="font-semibold text-[#202C35]">Supporting Evidence & Synthesis</p>
                        <p className="mt-1 text-[#737A78]">{df.summary}</p>
                        <p className="mt-1 font-mono-data text-[10px] text-[#829589]">
                          Citations: {df.supportingEvidenceIds.join(', ')}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <p><strong>Contradictory evidence:</strong> {df.contradictoryNote}</p>
                        <p><strong>Developmental implications:</strong> {df.developmentalImplications}</p>
                        <p><strong>Limitations:</strong> {df.limitations}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
