import { CheckCircle2, Download, Eye, EyeOff, Lock, Scale } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RatingBadge } from '../../components/ratings/RatingBadge';
import type { RigorRating } from '../../data/types';
import { calculateAgreementMetrics } from '../../lib/agreement';
import { exportValidationPdf } from '../../lib/export-pdf';
import { useRigorStore } from '../../store/useRigorStore';

export default function ValidationPage() {
  const validationRecords = useRigorStore((s) => s.validationRecords);
  const constructs = useRigorStore((s) => s.constructs);
  const dimensions = useRigorStore((s) => s.dimensions);
  const submitBlindHumanCoding = useRigorStore((s) => s.submitBlindHumanCoding);
  const resolveValidationDisagreement = useRigorStore((s) => s.resolveValidationDisagreement);
  const logExportEvent = useRigorStore((s) => s.logExportEvent);

  const [subjectFilter, setSubjectFilter] = useState<'all' | 'literacy' | 'mathematics'>('all');
  const [curriculumFilter, setCurriculumFilter] = useState<'all' | 'orig_rts' | 'rrts'>('all');
  const [selectedId, setSelectedId] = useState<string>(
    validationRecords.find((r) => r.humanRating === null)?.id ?? validationRecords[0]?.id ?? ''
  );

  // Stage A blind coding form state
  const [blindRating, setBlindRating] = useState<RigorRating>('more_rigorous');
  const [blindNotes, setBlindNotes] = useState('');

  // Disagreement resolution state
  const [adjudicateRating, setAdjudicateRating] = useState<RigorRating>('less_rigorous');
  const [methodNote, setMethodNote] = useState('');
  const [exporting, setExporting] = useState(false);

  const metrics = useMemo(() => calculateAgreementMetrics(validationRecords), [validationRecords]);

  const filteredRecords = useMemo(
    () =>
      validationRecords.filter((r) => {
        if (subjectFilter !== 'all' && r.subject !== subjectFilter) return false;
        if (curriculumFilter !== 'all' && r.curriculumId !== curriculumFilter) return false;
        return true;
      }),
    [validationRecords, subjectFilter, curriculumFilter]
  );

  const active =
    validationRecords.find((r) => r.id === selectedId) ?? filteredRecords[0] ?? validationRecords[0];

  const activeConstruct = constructs.find((c) => c.id === active?.constructId);
  const activeDimension = dimensions.find((d) => d.id === active?.dimension);

  const isBlindComplete = active?.humanRating !== null;

  const handleExportPdf = async () => {
    setExporting(true);
    try {
      await exportValidationPdf(validationRecords);
      logExportEvent('Validation Report PDF', 'Exported independent validation summary PDF (demo).');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DC] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
            INDEPENDENT VALIDATION STUDIO · CRITICAL CREDIBILITY LAYER
          </span>
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={exporting}
            className="inline-flex items-center gap-1.5 bg-[#202C35] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#31414D] disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            {exporting ? 'Exporting...' : 'Download Validation Report PDF'}
          </button>
        </div>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
          Blind Human Coding & AI Reconciliation
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#737A78]">
          At least two units per curriculum covering literacy and mathematics are hand-coded blindly before AI ratings are revealed. Percentage agreement is calculated strictly from paired local records—without fabricating kappa statistics.
        </p>
      </div>

      {/* 14.1 Validation Overview */}
      <div className="grid grid-cols-2 gap-px border border-[#E5E3DC] bg-[#E5E3DC] sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'AI-coded sample', val: metrics.totalAiSampleCount },
          { label: 'Hand-coded sample', val: metrics.totalHandCodedCount },
          { label: 'Exact matches', val: metrics.exactMatches },
          { label: 'Disagreements', val: metrics.disagreements },
          { label: 'Agreement %', val: `${metrics.overallAgreementPct}%` },
          { label: 'Unresolved', val: metrics.unresolvedDisagreements },
        ].map((k) => (
          <div key={k.label} className="bg-white p-3.5">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">{k.label}</span>
            <p className="mt-1 font-mono-data text-xl font-medium text-[#202C35]">{k.val}</p>
          </div>
        ))}
      </div>

      {/* 14.2 Sampling Plan Checklist + Sample Selector */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="border border-[#E5E3DC] bg-white p-5 space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3">
            <h2 className="font-serif-editorial text-lg text-[#202C35]">Validation Sample Selection</h2>
            <span
              className={`border px-2 py-0.5 font-mono-data text-[10px] ${
                metrics.checklist.meetsMinimumPlan
                  ? 'border-[#B9D2C4] bg-[#EBF3EE] text-[#26543F]'
                  : 'border-[#DDD0B0] bg-[#F6F1E4] text-[#745B29]'
              }`}
            >
              {metrics.checklist.meetsMinimumPlan ? 'Minimum Plan Met' : 'Plan Incomplete'}
            </span>
          </div>

          <div className="space-y-1.5 border border-[#E5E3DC] bg-[#F6F5F0] p-3 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2
                className={`h-3.5 w-3.5 ${metrics.checklist.origUnitCount >= 2 ? 'text-[#2F684E]' : 'text-[#737A78]'}`}
              />
              <span>Original RTS units coded: {metrics.checklist.origUnitCount} / 2 min</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2
                className={`h-3.5 w-3.5 ${metrics.checklist.rrtsUnitCount >= 2 ? 'text-[#2F684E]' : 'text-[#737A78]'}`}
              />
              <span>Reimagined RTS units coded: {metrics.checklist.rrtsUnitCount} / 2 min</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2
                className={`h-3.5 w-3.5 ${
                  metrics.checklist.hasLiteracy && metrics.checklist.hasMathematics
                    ? 'text-[#2F684E]'
                    : 'text-[#737A78]'
                }`}
              />
              <span>Covers both Literacy & Mathematics</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="Filter validation samples by subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as 'all' | 'literacy' | 'mathematics')}
              className="border border-[#E5E3DC] bg-[#F6F5F0] px-2 py-1.5 text-xs"
            >
              <option value="all">Literacy & Math</option>
              <option value="literacy">Literacy only</option>
              <option value="mathematics">Mathematics only</option>
            </select>
            <select
              aria-label="Filter validation samples by curriculum"
              value={curriculumFilter}
              onChange={(e) => setCurriculumFilter(e.target.value as 'all' | 'orig_rts' | 'rrts')}
              className="border border-[#E5E3DC] bg-[#F6F5F0] px-2 py-1.5 text-xs"
            >
              <option value="all">Both curricula</option>
              <option value="orig_rts">Original RTS</option>
              <option value="rrts">Reimagined RTS</option>
            </select>
          </div>

          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {filteredRecords.map((rec) => {
              const con = constructs.find((c) => c.id === rec.constructId);
              const isSelected = active?.id === rec.id;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => setSelectedId(rec.id)}
                  className={`block w-full border p-3 text-left text-xs transition-colors ${
                    isSelected
                      ? 'border-[#202C35] bg-[#EFEEE8]'
                      : 'border-[#E5E3DC] bg-white hover:bg-[#F6F5F0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-data text-[10px] uppercase text-[#829589]">
                      {rec.subject} · {rec.unitLabel}
                    </span>
                    <span className="font-mono-data text-[10px] text-[#737A78]">
                      {rec.humanRating === null ? 'Stage A (Blind)' : rec.resolutionStatus}
                    </span>
                  </div>
                  <p className="mt-1 font-medium text-[#202C35]">{con?.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 14.3 Stage A (Blind Human Coding) & Stage B (Revealed Comparison) */}
        <div className="border border-[#E5E3DC] bg-white p-6 lg:col-span-7 space-y-5">
          {active && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-3">
                <div>
                  <span className="font-mono-data text-[10px] uppercase text-[#829589]">
                    {isBlindComplete ? 'Stage B — Comparison & Adjudication' : 'Stage A — Independent Blind Human Coding'}
                  </span>
                  <h2 className="mt-0.5 font-serif-editorial text-xl text-[#202C35]">
                    {activeConstruct?.name} · {activeDimension?.name}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1 font-mono-data text-[10px] text-[#202C35]">
                  {isBlindComplete ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  {isBlindComplete ? 'AI Rating Revealed' : 'AI Rating Hidden'}
                </span>
              </div>

              <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 text-xs space-y-2">
                <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                  Source Material Excerpt · {active.sourceCitation}
                </p>
                <p className="leading-relaxed text-[#202C35]">{active.sourceExcerpt}</p>
                <p className="border-t border-[#E5E3DC] pt-2 text-[#737A78]">
                  <strong>Construct Definition:</strong> {activeConstruct?.definition}
                </p>
              </div>

              {!isBlindComplete ? (
                /* STAGE A: Strictly hides AI rating */
                <div className="space-y-4 border border-[#C5B9A5] bg-[#FFFDF8] p-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#202C35]">
                    <Lock className="h-3.5 w-3.5 text-[#A96F58]" />
                    <span>
                      AI rating is withheld during Stage A to preserve independent human validation.
                    </span>
                  </div>

                  <div>
                    <label htmlFor="blind-rating-select" className="block text-xs font-medium text-[#202C35]">
                      Select Independent Human Rating
                    </label>
                    <select
                      id="blind-rating-select"
                      value={blindRating}
                      onChange={(e) => setBlindRating(e.target.value as RigorRating)}
                      className="mt-1.5 w-full border border-[#E5E3DC] bg-white px-3 py-2 text-xs"
                    >
                      <option value="more_rigorous">More rigorous (MR)</option>
                      <option value="less_rigorous">Less rigorous (LR)</option>
                      <option value="no_change">No change (NC)</option>
                      <option value="new">New (NEW)</option>
                      <option value="removed">Removed (REM)</option>
                      <option value="insufficient_evidence">Insufficient evidence (IE)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="blind-notes-input" className="block text-xs font-medium text-[#202C35]">
                      Reviewer Justification Notes
                    </label>
                    <textarea
                      id="blind-notes-input"
                      rows={3}
                      value={blindNotes}
                      onChange={(e) => setBlindNotes(e.target.value)}
                      placeholder="Document your independent rationale prior to seeing the AI suggestion..."
                      className="mt-1.5 w-full border border-[#E5E3DC] bg-white px-3 py-2 text-xs"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      submitBlindHumanCoding(
                        active.id,
                        blindRating,
                        blindNotes.trim() || 'Independent blind human rating submitted.'
                      );
                      setBlindNotes('');
                    }}
                    className="bg-[#202C35] px-5 py-2 text-xs font-medium text-white hover:bg-[#31414D]"
                  >
                    Submit Independent Coding & Reveal Stage B
                  </button>
                </div>
              ) : (
                /* STAGE B: Revealed comparison & disagreement resolution */
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4">
                      <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
                        AI-Assisted Suggestion
                      </span>
                      <div className="mt-2">
                        <RatingBadge rating={active.aiRating} />
                      </div>
                      <p className="mt-2 text-xs text-[#737A78]">{active.aiRationale}</p>
                    </div>

                    <div className="border border-[#202C35] bg-white p-4">
                      <span className="font-mono-data text-[10px] uppercase text-[#829589]">
                        Independent Human Rating
                      </span>
                      <div className="mt-2">
                        <RatingBadge rating={active.humanRating!} />
                      </div>
                      <p className="mt-2 text-xs text-[#202C35]">{active.humanNotes}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border border-[#E5E3DC] bg-[#EFEEE8]/60 px-4 py-3 text-xs">
                    <span>
                      <strong>Exact agreement:</strong>{' '}
                      {active.aiRating === active.humanRating ? 'Yes (Exact match)' : `No (${active.disagreementType})`}
                    </span>
                    <span className="font-mono-data">
                      Resolution: {active.resolutionStatus}
                      {active.finalAdjudicatedRating ? ` → ${active.finalAdjudicatedRating}` : ''}
                    </span>
                  </div>

                  {/* Disagreement Resolution Controls */}
                  {active.aiRating !== active.humanRating && (
                    <div className="border border-[#DFBCB0] bg-[#F7ECE8]/40 p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#8B422E]">
                        <Scale className="h-4 w-4" />
                        <span>Disagreement Adjudication Controls</span>
                      </div>

                      <input
                        type="text"
                        value={methodNote}
                        onChange={(e) => setMethodNote(e.target.value)}
                        placeholder="Add methodological adjudication note..."
                        className="w-full border border-[#E5E3DC] bg-white px-3 py-1.5 text-xs"
                      />

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            resolveValidationDisagreement(
                              active.id,
                              'Accepted human',
                              active.humanRating,
                              methodNote || 'Accepted independent human rating.'
                            )
                          }
                          className="bg-[#2F684E] px-3 py-1.5 text-xs font-medium text-white"
                        >
                          Accept human rating
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            resolveValidationDisagreement(
                              active.id,
                              'Retained AI',
                              active.aiRating,
                              methodNote || 'Retained AI-assisted rating.'
                            )
                          }
                          className="border border-[#202C35] bg-white px-3 py-1.5 text-xs font-medium text-[#202C35]"
                        >
                          Retain AI-assisted rating
                        </button>
                        <div className="flex items-center gap-1">
                          <select
                            aria-label="Assign adjudicated rating"
                            value={adjudicateRating}
                            onChange={(e) => setAdjudicateRating(e.target.value as RigorRating)}
                            className="border border-[#E5E3DC] bg-white px-2 py-1.5 text-xs"
                          >
                            <option value="more_rigorous">MR</option>
                            <option value="less_rigorous">LR</option>
                            <option value="no_change">NC</option>
                            <option value="insufficient_evidence">IE</option>
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              resolveValidationDisagreement(
                                active.id,
                                'Adjudicated new',
                                adjudicateRating,
                                methodNote || `Assigned adjudicated rating ${adjudicateRating}.`
                              )
                            }
                            className="bg-[#202C35] px-3 py-1.5 text-xs font-medium text-white"
                          >
                            Assign new
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            resolveValidationDisagreement(
                              active.id,
                              'Unresolved',
                              null,
                              methodNote || 'Marked unresolved pending panel review.'
                            )
                          }
                          className="border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-1.5 text-xs text-[#737A78]"
                        >
                          Mark unresolved
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 14.4 Agreement Breakdowns (Exact Percentage Only) */}
      <section className="border border-[#E5E3DC] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-3">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">
            Percentage Agreement Breakdown (Exact Matches / Total Paired × 100)
          </h2>
          <span className="font-mono-data text-[11px] text-[#737A78]">
            Simple percentage only — no fabricated kappa on illustrative sample
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3 text-xs">
          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 space-y-2">
            <p className="font-mono-data text-[10px] uppercase text-[#737A78]">By Subject</p>
            {metrics.bySubject.map((s) => (
              <div key={s.subject} className="flex justify-between">
                <span>{s.label}</span>
                <span className="font-mono-data font-medium">
                  {s.pct}% ({s.matches}/{s.total})
                </span>
              </div>
            ))}
          </div>

          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 space-y-2">
            <p className="font-mono-data text-[10px] uppercase text-[#737A78]">By Curriculum</p>
            {metrics.byCurriculum.map((c) => (
              <div key={c.curriculumId} className="flex justify-between">
                <span>{c.curriculum}</span>
                <span className="font-mono-data font-medium">
                  {c.pct}% ({c.matches}/{c.total})
                </span>
              </div>
            ))}
          </div>

          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 space-y-2">
            <p className="font-mono-data text-[10px] uppercase text-[#737A78]">Disagreement Distribution</p>
            {metrics.disagreementDistribution.map((d) => (
              <div key={d.type} className="flex justify-between">
                <span>{d.type}</span>
                <span className="font-mono-data font-medium">{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
