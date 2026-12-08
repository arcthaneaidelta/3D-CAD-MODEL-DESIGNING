import { AlertTriangle, Check, Flag, Play, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ConfirmDialog } from '../../components/dialogs/ConfirmDialog';
import { EvidenceDrawer } from '../../components/evidence/EvidenceDrawer';
import { RatingBadge } from '../../components/ratings/RatingBadge';
import type { RigorDimensionId, RigorRating } from '../../data/types';
import { useRigorStore } from '../../store/useRigorStore';

const SEVEN_ANALYSIS_STEPS = [
  '1. Inspecting selected source content',
  '2. Identifying possible learning constructs',
  '3. Mapping constructs to approved framework',
  '4. Comparing original and redesigned evidence',
  '5. Generating evidence-linked rating suggestion',
  '6. Attaching page-level citation references',
  '7. Marking result as awaiting human review',
];

export default function CodingStudioPage() {
  const units = useRigorStore((s) => s.units);
  const constructs = useRigorStore((s) => s.constructs);
  const dimensions = useRigorStore((s) => s.dimensions);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const runSimulatedAiAnalysis = useRigorStore((s) => s.runSimulatedAiAnalysis);
  const updateCodingRating = useRigorStore((s) => s.updateCodingRating);
  const flagCodingDisagreement = useRigorStore((s) => s.flagCodingDisagreement);
  const requestAdditionalEvidence = useRigorStore((s) => s.requestAdditionalEvidence);

  const [selectedCurriculum, setSelectedCurriculum] = useState<'orig_rts' | 'rrts'>('rrts');
  const [selectedConstructId, setSelectedConstructId] = useState<string>(constructs[5]?.id ?? constructs[0].id);
  const [selectedDimension, setSelectedDimension] = useState<RigorDimensionId>('cognitive_demand');
  const [selectedPageIdx, setSelectedPageIdx] = useState(0);

  const [simRunning, setSimRunning] = useState(false);
  const [simStepIdx, setSimStepIdx] = useState<number>(-1);
  const [reviewerNote, setReviewerNote] = useState('');
  const [overrideRating, setOverrideRating] = useState<RigorRating>('more_rigorous');
  const [rejectConfirmOpen, setRejectConfirmOpen] = useState(false);
  const [drawerConstructId, setDrawerConstructId] = useState<string | null>(null);

  const filteredUnits = useMemo(
    () => units.filter((u) => u.curriculumId === selectedCurriculum),
    [units, selectedCurriculum]
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(filteredUnits[1]?.id ?? filteredUnits[0]?.id ?? '');

  useEffect(() => {
    const valid = filteredUnits.some((u) => u.id === selectedUnitId);
    if (!valid && filteredUnits[0]) {
      setSelectedUnitId(filteredUnits[0].id);
    }
  }, [filteredUnits, selectedUnitId]);

  const activeUnit = filteredUnits.find((u) => u.id === selectedUnitId) ?? filteredUnits[0];
  const activeLesson = activeUnit?.lessons[0];

  const activeRecord = useMemo(
    () =>
      codingRecords.find(
        (r) => r.constructId === selectedConstructId && r.dimension === selectedDimension
      ) ?? codingRecords[0],
    [codingRecords, selectedConstructId, selectedDimension]
  );

  useEffect(() => {
    if (activeRecord) {
      setOverrideRating(activeRecord.rating);
    }
  }, [activeRecord]);

  const linkedEvidence = useMemo(
    () => evidence.filter((e) => activeRecord?.evidenceIds.includes(e.id)),
    [evidence, activeRecord]
  );

  const activeConstruct = constructs.find((c) => c.id === selectedConstructId);

  const handleRunSimulation = () => {
    if (simRunning) return;
    setSimRunning(true);
    setSimStepIdx(0);

    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      if (step < SEVEN_ANALYSIS_STEPS.length) {
        setSimStepIdx(step);
      } else {
        clearInterval(timer);
        setSimRunning(false);
        setSimStepIdx(-1);
        runSimulatedAiAnalysis(selectedConstructId, selectedDimension);
      }
    }, 320);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E5E3DC] pb-5">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          AI CODING STUDIO · DETERMINISTIC DEMONSTRATION
        </span>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif-editorial text-3xl text-[#202C35]">
              Evidence-Linked AI Coding & Human Review
            </h1>
            <p className="mt-1 text-sm text-[#737A78]">
              Inspect simulated curriculum passages, run the 7-stage local analysis, and accept, revise, or reject AI suggestions. Rating changes propagate directly to the Rigor Matrix.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRunSimulation}
            disabled={simRunning}
            className="inline-flex items-center gap-2 bg-[#202C35] px-4 py-2 text-xs font-medium text-white hover:bg-[#31414D] disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" />
            {simRunning ? 'Analyzing local dataset...' : 'Analyze selected content'}
          </button>
        </div>
      </div>

      {/* Simulated 7-Stage Pipeline Banner */}
      {simRunning && (
        <div className="border border-[#829589] bg-[#EBF3EE] p-4" role="status" aria-live="polite">
          <div className="flex items-center justify-between text-xs font-medium text-[#26543F]">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              {SEVEN_ANALYSIS_STEPS[simStepIdx]}
            </span>
            <span className="font-mono-data">
              Stage {simStepIdx + 1} / {SEVEN_ANALYSIS_STEPS.length}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full bg-white">
            <div
              className="h-full bg-[#2F684E] transition-all duration-200"
              style={{ width: `${((simStepIdx + 1) / SEVEN_ANALYSIS_STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Three-Column Desktop Workspace */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left Column: Source Navigation */}
        <aside className="border border-[#E5E3DC] bg-white p-4 space-y-4 lg:col-span-3">
          <h2 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
            1. Source Navigation
          </h2>

          <div>
            <span className="block text-xs font-medium text-[#202C35]">Curriculum</span>
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setSelectedCurriculum('orig_rts')}
                className={`border px-2 py-1.5 text-xs ${
                  selectedCurriculum === 'orig_rts'
                    ? 'border-[#202C35] bg-[#202C35] text-white'
                    : 'border-[#E5E3DC] bg-[#F6F5F0]'
                }`}
              >
                Original
              </button>
              <button
                type="button"
                onClick={() => setSelectedCurriculum('rrts')}
                className={`border px-2 py-1.5 text-xs ${
                  selectedCurriculum === 'rrts'
                    ? 'border-[#202C35] bg-[#202C35] text-white'
                    : 'border-[#E5E3DC] bg-[#F6F5F0]'
                }`}
              >
                Redesigned
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202C35]">Unit Selector</label>
            <select
              value={activeUnit?.id ?? ''}
              onChange={(e) => setSelectedUnitId(e.target.value)}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
            >
              {filteredUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.code} — {u.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202C35]">Lesson</label>
            <div className="mt-1 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs text-[#202C35]">
              {activeLesson ? `${activeLesson.code}: ${activeLesson.title} (${activeLesson.pageRange})` : 'No lesson selected'}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202C35]">Construct Selector</label>
            <select
              value={selectedConstructId}
              onChange={(e) => setSelectedConstructId(e.target.value)}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
            >
              {constructs.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202C35]">Rigor Dimension</label>
            <select
              value={selectedDimension}
              onChange={(e) => setSelectedDimension(e.target.value as RigorDimensionId)}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
            >
              {dimensions.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.number}. {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#202C35]">Document Page Navigation</span>
            <div className="mt-1.5 flex gap-1">
              {[0, 1, 2].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSelectedPageIdx(p)}
                  className={`flex-1 border py-1 font-mono-data text-xs ${
                    selectedPageIdx === p ? 'border-[#202C35] bg-[#EFEEE8] font-medium' : 'border-[#E5E3DC]'
                  }`}
                >
                  p. {10 + p * 4}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Column: Source Analysis */}
        <section className="border border-[#E5E3DC] bg-white p-5 space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3">
            <h2 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              2. Source Analysis Excerpts (Illustrative)
            </h2>
            <span className="font-mono-data text-[10px] text-[#737A78]">
              {activeUnit?.code} · Page {10 + selectedPageIdx * 4}
            </span>
          </div>

          <div className="space-y-3">
            {linkedEvidence.length === 0 ? (
              <div className="border border-[#DDD0B0] bg-[#F6F1E4] p-4 text-xs text-[#745B29]">
                No linked source excerpts for this construct. Use &ldquo;Request additional evidence&rdquo; to flag.
              </div>
            ) : (
              linkedEvidence.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setDrawerConstructId(selectedConstructId)}
                  className="block w-full border border-[#E5E3DC] bg-[#F6F5F0] p-4 text-left hover:border-[#202C35] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-data text-[10px] uppercase text-[#829589]">
                      {ev.id} · {ev.curriculumName}
                    </span>
                    <span className="border border-[#E5E3DC] bg-white px-2 py-0.5 font-mono-data text-[10px] text-[#202C35]">
                      {ev.unitLabel} · {ev.pageNumber ? `p. ${ev.pageNumber}` : 'Page unverified'}
                    </span>
                  </div>
                  <p className="mt-2 bg-[#FFFDF6] border-l-2 border-[#829589] pl-3 py-1 text-xs leading-relaxed text-[#202C35]">
                    {ev.excerpt}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#737A78]">
                    <span>Construct: {activeConstruct?.name}</span>
                    <span className="underline text-[#202C35]">Inspect full citation →</span>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Lesson Activity Indicators */}
          {activeLesson && activeLesson.sampleExcerpts.length > 0 && (
            <div className="border-t border-[#E5E3DC] pt-4">
              <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                Unit Lesson Activity Indicators ({activeUnit?.code})
              </p>
              <div className="mt-2 space-y-2">
                {activeLesson.sampleExcerpts.map((ex) => (
                  <div key={ex.id} className="border border-[#E5E3DC] p-3 text-xs">
                    <div className="flex items-center justify-between font-mono-data text-[10px] text-[#737A78]">
                      <span>Activity: {ex.activityType}</span>
                      <span>p. {ex.pageNumber}</span>
                    </div>
                    <p className="mt-1 text-[#202C35]">{ex.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right Column: AI Coding Assistant & Human Controls */}
        <section className="border border-[#E5E3DC] bg-white p-5 space-y-4 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3">
            <h2 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              3. Illustrative Coding Result
            </h2>
            <span className="border border-[#E5E3DC] bg-[#F6F5F0] px-2 py-0.5 font-mono-data text-[10px] text-[#202C35]">
              {activeRecord?.reviewStatus}
            </span>
          </div>

          {activeRecord && (
            <>
              <div>
                <p className="font-mono-data text-[10px] uppercase text-[#829589]">
                  DEMO CONSTRUCT · {activeConstruct?.name}
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <RatingBadge rating={activeRecord.rating} />
                  <span className="font-mono-data text-[11px] text-[#737A78]">
                    Confidence: {activeRecord.aiConfidence}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#202C35]">
                  Dimension: {dimensions.find((d) => d.id === activeRecord.dimension)?.name}
                </p>
              </div>

              {activeRecord.rating === 'insufficient_evidence' && (
                <div className="flex items-start gap-2 border border-[#DDD0B0] bg-[#F6F1E4] p-3 text-xs text-[#745B29]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Missing or unverified evidence warning: hold separate from No change.</span>
                </div>
              )}

              <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-3.5 text-xs leading-relaxed text-[#202C35]">
                <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                  Evidence-Linked AI Explanation
                </p>
                <p className="mt-1">{activeRecord.aiReasoning}</p>
              </div>

              {/* 10.4 Human Review Controls */}
              <div className="space-y-3 border-t border-[#E5E3DC] pt-4">
                <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                  Human Review Controls
                </p>

                <div className="flex gap-2">
                  <select
                    aria-label="Override rating"
                    value={overrideRating}
                    onChange={(e) => setOverrideRating(e.target.value as RigorRating)}
                    className="flex-1 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
                  >
                    <option value="more_rigorous">More rigorous</option>
                    <option value="less_rigorous">Less rigorous</option>
                    <option value="no_change">No change</option>
                    <option value="new">New</option>
                    <option value="removed">Removed</option>
                    <option value="insufficient_evidence">Insufficient evidence</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateCodingRating(
                        activeRecord.id,
                        overrideRating,
                        'Approved',
                        reviewerNote || 'Changed rating in AI Coding Studio.'
                      )
                    }
                    className="border border-[#202C35] bg-white px-3 py-1.5 text-xs font-medium text-[#202C35] hover:bg-[#EFEEE8]"
                  >
                    Change rating
                  </button>
                </div>

                <input
                  type="text"
                  value={reviewerNote}
                  onChange={(e) => setReviewerNote(e.target.value)}
                  placeholder="Add reviewer note..."
                  className="w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-1.5 text-xs"
                />

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateCodingRating(
                        activeRecord.id,
                        activeRecord.aiSuggestedRating,
                        'Approved',
                        reviewerNote || 'Accepted AI suggestion after source verification.'
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 bg-[#2F684E] px-3 py-2 text-xs font-medium text-white hover:brightness-95"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Accept suggestion
                  </button>

                  <button
                    type="button"
                    onClick={() => setRejectConfirmOpen(true)}
                    className="inline-flex items-center justify-center gap-1 border border-[#DABABA] bg-[#F5EBEB] px-3 py-2 text-xs font-medium text-[#733B3B] hover:brightness-95"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Reject suggestion
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      requestAdditionalEvidence(
                        activeRecord.id,
                        reviewerNote || 'Requested additional source pages before finalizing.'
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-[11px] text-[#202C35] hover:bg-[#EFEEE8]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Request evidence
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      flagCodingDisagreement(
                        activeRecord.id,
                        !activeRecord.flaggedForDisagreement,
                        reviewerNote || 'Flagged for cross-reviewer disagreement check.'
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-[11px] text-[#8B422E] hover:bg-[#F7ECE8]"
                  >
                    <Flag className="h-3 w-3" />
                    {activeRecord.flaggedForDisagreement ? 'Flagged' : 'Flag disagreement'}
                  </button>
                </div>
              </div>

              {/* 10.5 Coding History */}
              <div className="border-t border-[#E5E3DC] pt-4">
                <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                  Coding History · AI ({activeRecord.aiSuggestedRating}) vs. Human (
                  {activeRecord.humanReviewedRating ?? 'Pending'})
                </p>
                <div className="mt-2 max-h-36 space-y-2 overflow-y-auto border-l-2 border-[#E5E3DC] pl-3 text-[11px]">
                  {activeRecord.revisions.map((rev) => (
                    <div key={rev.id}>
                      <span className="font-mono-data text-[#737A78]">{rev.timestamp} · {rev.actor}</span>
                      <p className="text-[#202C35]">
                        {rev.previousRating} → <strong>{rev.newRating}</strong> ({rev.note})
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      <EvidenceDrawer
        constructId={drawerConstructId}
        focusDimension={selectedDimension}
        onClose={() => setDrawerConstructId(null)}
      />

      <ConfirmDialog
        open={rejectConfirmOpen}
        title="Reject AI coding suggestion?"
        description="Rejecting this suggestion marks the dimension rating as Disputed and flags it for independent human adjudication in the Rigor Matrix."
        confirmLabel="Reject suggestion"
        onConfirm={() => {
          if (activeRecord) {
            updateCodingRating(
              activeRecord.id,
              overrideRating,
              'Rejected',
              reviewerNote || 'AI suggestion rejected by reviewer.'
            );
          }
          setRejectConfirmOpen(false);
        }}
        onCancel={() => setRejectConfirmOpen(false)}
      />
    </div>
  );
}
