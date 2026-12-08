import { ChevronDown, ChevronRight, Download, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '../../components/dialogs/ConfirmDialog';
import { RATING_META, RatingBadge } from '../../components/ratings/RatingBadge';
import type { RigorDimensionId, RigorRating } from '../../data/types';
import { exportFrameworkPdf } from '../../lib/export-pdf';
import { useRigorStore } from '../../store/useRigorStore';

const ALL_RATINGS: RigorRating[] = [
  'more_rigorous',
  'less_rigorous',
  'no_change',
  'new',
  'removed',
  'insufficient_evidence',
];

export default function FrameworkPage() {
  const project = useRigorStore((s) => s.project);
  const dimensions = useRigorStore((s) => s.dimensions);
  const frameworkHistory = useRigorStore((s) => s.frameworkHistory);
  const updateDimension = useRigorStore((s) => s.updateDimension);
  const addDimensionIndicator = useRigorStore((s) => s.addDimensionIndicator);
  const removeDimensionIndicator = useRigorStore((s) => s.removeDimensionIndicator);
  const advanceFrameworkWorkflow = useRigorStore((s) => s.advanceFrameworkWorkflow);
  const logExportEvent = useRigorStore((s) => s.logExportEvent);

  const [expandedId, setExpandedId] = useState<RigorDimensionId | null>('coverage');
  const [selectedScale, setSelectedScale] = useState<RigorRating>('more_rigorous');
  const [newIndicatorText, setNewIndicatorText] = useState<Record<string, string>>({});
  const [workflowNote, setWorkflowNote] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [pendingRemove, setPendingRemove] = useState<{
    dimId: RigorDimensionId;
    index: number;
    label: string;
  } | null>(null);
  const [exporting, setExporting] = useState(false);

  const handleExportPdf = async () => {
    setExporting(true);
    try {
      await exportFrameworkPdf({ project, dimensions });
      logExportEvent('Framework PDF', 'Downloaded proposed rigor framework PDF (demo).');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DC] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
            RESEARCH FRAMEWORK BUILDER · DELIVERABLE 1 PROTOTYPE
          </span>
          <div className="flex items-center gap-2">
            <span className="border border-[#E5E3DC] bg-white px-2.5 py-1 font-mono-data text-[11px] text-[#202C35]">
              Status: {project.frameworkStatus}
            </span>
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={exporting}
              className="inline-flex items-center gap-1.5 bg-[#202C35] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#31414D] disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              {exporting ? 'Generating PDF...' : 'Download Framework PDF'}
            </button>
          </div>
        </div>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35] sm:text-4xl">
          Define what rigor means before measuring it.
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#737A78]">
          A transparent coding framework ensures that curriculum comparisons are consistent, interpretable, and supported by documented criteria. Proposed indicators below are prototype definitions for demonstration, not Acelero-approved standards.
        </p>
      </div>

      {/* Interactive Rating Scale */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <h2 className="font-serif-editorial text-xl text-[#202C35]">Illustrative Rigor Rating Scale</h2>
        <p className="mt-1 text-xs text-[#737A78]">
          Select a rating to inspect its operational definition. Insufficient evidence is tracked separately from No change.
        </p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_RATINGS.map((r) => {
            const meta = RATING_META[r];
            const active = selectedScale === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedScale(r)}
                className={`border p-3.5 text-left transition-colors ${
                  active ? 'border-[#202C35] bg-[#F6F5F0]' : 'border-[#E5E3DC] bg-white hover:bg-[#F6F5F0]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <RatingBadge rating={r} />
                  {r === 'insufficient_evidence' && (
                    <span className="font-mono-data text-[10px] text-[#745B29]">Separate state</span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#737A78]">{meta.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 border border-[#E5E3DC] bg-[#EFEEE8]/65 p-3.5 text-xs text-[#202C35]">
          <strong>Live sample rating preview ({RATING_META[selectedScale].code}):</strong> When a dimension changes to{' '}
          <span className="font-medium">{RATING_META[selectedScale].label}</span>, the Rigor Matrix records the dimension rating alongside its evidence anchor and applies the construct conflict rule.
        </div>
      </section>

      {/* Five Configurable Dimensions */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-editorial text-2xl text-[#202C35]">
            Five Configurable Rigor Dimensions
          </h2>
          <span className="font-mono-data text-[11px] text-[#737A78]">
            Changes persist locally across session
          </span>
        </div>

        {dimensions.map((dim) => {
          const isOpen = expandedId === dim.id;
          return (
            <div key={dim.id} className="border border-[#E5E3DC] bg-white">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : dim.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F6F5F0]/70 transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 text-[#737A78]" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#737A78]" />
                  )}
                  <div>
                    <span className="font-mono-data text-[11px] text-[#829589]">
                      Dimension {dim.number}
                    </span>
                    <h3 className="font-serif-editorial text-lg text-[#202C35]">{dim.name}</h3>
                  </div>
                </div>
                <span className="font-mono-data text-xs text-[#737A78]">
                  {dim.indicators.length} indicators
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[#E5E3DC] bg-[#F6F5F0]/50 p-5 space-y-5">
                  <div>
                    <label className="block font-mono-data text-[11px] uppercase text-[#737A78]">
                      Editable Dimension Definition
                    </label>
                    <textarea
                      rows={2}
                      value={dim.definition}
                      onChange={(e) => updateDimension(dim.id, { definition: e.target.value })}
                      className="mt-1.5 w-full border border-[#E5E3DC] bg-white px-3 py-2 text-sm text-[#202C35]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono-data text-[11px] uppercase text-[#737A78]">
                      Analytical Indicators (Proposed Prototype Criteria)
                    </label>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {dim.indicators.map((ind, idx) => (
                        <li
                          key={`${dim.id}-${idx}`}
                          className="flex items-center justify-between gap-2 border border-[#E5E3DC] bg-white px-3 py-2 text-xs text-[#202C35]"
                        >
                          <span>{ind}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingRemove({ dimId: dim.id, index: idx, label: ind })
                            }
                            className="p-1 text-[#737A78] hover:text-[#A96F58]"
                            aria-label={`Remove indicator ${ind}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        value={newIndicatorText[dim.id] ?? ''}
                        onChange={(e) =>
                          setNewIndicatorText({ ...newIndicatorText, [dim.id]: e.target.value })
                        }
                        placeholder="Add new analytical indicator..."
                        className="flex-1 border border-[#E5E3DC] bg-white px-3 py-1.5 text-xs text-[#202C35]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const val = (newIndicatorText[dim.id] ?? '').trim();
                          if (!val) return;
                          addDimensionIndicator(dim.id, val);
                          setNewIndicatorText({ ...newIndicatorText, [dim.id]: '' });
                        }}
                        className="inline-flex items-center gap-1 border border-[#202C35] bg-[#202C35] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#31414D]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block font-mono-data text-[11px] uppercase text-[#737A78]">
                        Evidence Requirement
                      </label>
                      <select
                        value={dim.evidenceRequirement}
                        onChange={(e) =>
                          updateDimension(dim.id, { evidenceRequirement: e.target.value })
                        }
                        className="mt-1.5 w-full border border-[#E5E3DC] bg-white px-3 py-2 text-xs text-[#202C35]"
                      >
                        <option value="Requires >=2 lesson citations showing frequency/pacing across units.">
                          Requires &gt;=2 lesson citations showing frequency/pacing across units.
                        </option>
                        <option value="Requires verbatim child-facing prompt or task expectation.">
                          Requires verbatim child-facing prompt or task expectation.
                        </option>
                        <option value="Requires educator facilitation text or modeling script.">
                          Requires educator facilitation text or modeling script.
                        </option>
                        <option value="Requires age-specific or tiered scaffolding documentation.">
                          Requires age-specific or tiered scaffolding documentation.
                        </option>
                        <option value="Requires cross-reference to standards document or ELOF indicator.">
                          Requires cross-reference to standards document or ELOF indicator.
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono-data text-[11px] uppercase text-[#737A78]">
                        Reviewer Notes
                      </label>
                      <input
                        type="text"
                        value={dim.reviewerNotes}
                        onChange={(e) => updateDimension(dim.id, { reviewerNotes: e.target.value })}
                        className="mt-1.5 w-full border border-[#E5E3DC] bg-white px-3 py-2 text-xs text-[#202C35]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Approval Workflow & History */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="border border-[#E5E3DC] bg-white p-6 lg:col-span-6 space-y-4">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">Framework Approval Workflow</h2>
          <p className="text-xs text-[#737A78]">
            Manage prototype approval states locally and preview the compiled specification.
          </p>
          <input
            type="text"
            value={workflowNote}
            onChange={(e) => setWorkflowNote(e.target.value)}
            placeholder="Optional version note (e.g., Adjusted explicitness indicator)..."
            className="w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2 text-xs text-[#202C35]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                advanceFrameworkWorkflow('Draft saved', workflowNote || 'Saved working framework draft.');
                setWorkflowNote('');
              }}
              className="border border-[#E5E3DC] bg-[#F6F5F0] px-3.5 py-2 text-xs font-medium text-[#202C35] hover:bg-[#EFEEE8]"
            >
              Save draft
            </button>
            <button
              type="button"
              onClick={() => setPreviewOpen(!previewOpen)}
              className="border border-[#E5E3DC] bg-white px-3.5 py-2 text-xs font-medium text-[#202C35] hover:bg-[#F6F5F0]"
            >
              {previewOpen ? 'Hide preview' : 'Preview framework'}
            </button>
            <button
              type="button"
              onClick={() => {
                advanceFrameworkWorkflow(
                  'Submitted for approval',
                  workflowNote || 'Submitted prototype framework for review.'
                );
                setWorkflowNote('');
              }}
              className="border border-[#829589] bg-[#EBF3EE] px-3.5 py-2 text-xs font-medium text-[#26543F] hover:brightness-95"
            >
              Submit for approval
            </button>
            <button
              type="button"
              onClick={() => {
                advanceFrameworkWorkflow(
                  'Approved (demo state)',
                  workflowNote || 'Approved framework for illustrative coding.'
                );
                setWorkflowNote('');
              }}
              className="bg-[#202C35] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#31414D]"
            >
              Approve framework
            </button>
          </div>

          {previewOpen && (
            <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 text-xs space-y-2">
              <p className="font-mono-data text-[11px] uppercase text-[#737A78]">
                Framework Specification Preview ({project.frameworkVersion})
              </p>
              {dimensions.map((d) => (
                <div key={d.id}>
                  <strong>
                    {d.number}. {d.name}:
                  </strong>{' '}
                  {d.definition} ({d.indicators.length} indicators)
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border border-[#E5E3DC] bg-white p-6 lg:col-span-6">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">
            Approval History (Demo Information)
          </h2>
          <div className="mt-4 space-y-3 divide-y divide-[#E5E3DC]">
            {frameworkHistory.map((h) => (
              <div key={h.id} className="pt-3 first:pt-0 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono-data font-medium text-[#202C35]">
                    {h.version} · {h.action}
                  </span>
                  <span className="font-mono-data text-[11px] text-[#737A78]">{h.timestamp}</span>
                </div>
                <p className="mt-0.5 text-[#737A78]">Role: {h.reviewerRole}</p>
                <p className="mt-1 text-[#202C35]">{h.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConfirmDialog
        open={pendingRemove !== null}
        title="Remove analytical indicator?"
        description={`Remove "${pendingRemove?.label ?? ''}" from this rigor dimension? You can re-add indicators at any time or reset the demo.`}
        confirmLabel="Remove indicator"
        onConfirm={() => {
          if (pendingRemove) {
            removeDimensionIndicator(pendingRemove.dimId, pendingRemove.index);
          }
          setPendingRemove(null);
        }}
        onCancel={() => setPendingRemove(null)}
      />
    </div>
  );
}
