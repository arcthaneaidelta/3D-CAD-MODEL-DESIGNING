import { Check, Copy, ExternalLink, Flag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { RigorDimensionId, RigorRating } from '../../data/types';
import { computeOverallConstructRating } from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';
import { RatingBadge } from '../ratings/RatingBadge';

interface EvidenceDrawerProps {
  constructId: string | null;
  focusDimension?: RigorDimensionId | null;
  onClose: () => void;
}

const DIM_LABELS: Record<RigorDimensionId, string> = {
  coverage: 'Coverage and dosage',
  cognitive_demand: 'Cognitive demand',
  explicitness: 'Explicitness',
  developmental_progression: 'Developmental progression',
  standards_alignment: 'Standards alignment',
};

export function EvidenceDrawer({ constructId, focusDimension, onClose }: EvidenceDrawerProps) {
  const navigate = useNavigate();
  const constructs = useRigorStore((s) => s.constructs);
  const domains = useRigorStore((s) => s.domains);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const updateCodingRating = useRigorStore((s) => s.updateCodingRating);
  const flagEvidenceForCorrection = useRigorStore((s) => s.flagEvidenceForCorrection);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');

  useEffect(() => {
    if (!constructId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [constructId, onClose]);

  if (!constructId) return null;

  const construct = constructs.find((c) => c.id === constructId);
  if (!construct) return null;

  const domain = domains.find((d) => d.id === construct.domainId);
  const records = codingRecords.filter((r) => r.constructId === construct.id);
  const activeRecord =
    (focusDimension ? records.find((r) => r.dimension === focusDimension) : records[0]) ?? records[0];

  const linkedEvidenceIds = Array.from(new Set(records.flatMap((r) => r.evidenceIds)));
  const linkedEvidence = evidence.filter((e) => linkedEvidenceIds.includes(e.id));
  const origEvidence = linkedEvidence.filter((e) => e.curriculumId === 'orig_rts');
  const rrtsEvidence = linkedEvidence.filter((e) => e.curriculumId === 'rrts');

  const { rating: overallRating, ruleExplanation } = computeOverallConstructRating(records);

  const handleCopyCitation = (evId: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(evId);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#202C35]/35" role="dialog" aria-modal="true" aria-label="Evidence and Rating Details">
      <div className="flex h-full w-full max-w-2xl flex-col border-l border-[#E5E3DC] bg-white">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DC] bg-[#F6F5F0] px-6 py-4">
          <div>
            <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              1. Domain: {domain?.name ?? 'Illustrative Domain'}
            </p>
            <h2 className="mt-1 font-serif-editorial text-2xl text-[#202C35]">{construct.name}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <RatingBadge rating={overallRating} />
              <span className="font-mono-data text-[11px] text-[#737A78]">
                DEMO DATA — ILLUSTRATIVE EVIDENCE TRACE
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#E5E3DC] bg-white p-1.5 text-[#737A78] hover:text-[#202C35]"
            aria-label="Close evidence drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5 text-sm">
          {/* 2. Construct definition */}
          <section>
            <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              2. Construct Definition
            </h3>
            <p className="mt-1.5 leading-relaxed text-[#202C35]">{construct.definition}</p>
            <p className="mt-1 text-xs text-[#737A78]">Age note: {construct.targetAgeNote}</p>
          </section>

          {/* 3 & 4. Original vs Redesigned Curriculum Evidence */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4">
              <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
                3. Original Curriculum Evidence
              </h3>
              {origEvidence.length === 0 ? (
                <p className="mt-2 text-xs italic text-[#737A78]">
                  No baseline counterpart excerpt linked in illustrative sample.
                </p>
              ) : (
                <div className="mt-2 space-y-3">
                  {origEvidence.map((ev) => (
                    <div key={ev.id} className="border-t border-[#E5E3DC] pt-2 first:border-t-0 first:pt-0">
                      <p className="font-mono-data text-[11px] text-[#202C35]">
                        {ev.unitLabel} · {ev.lessonLabel} · {ev.pageNumber ? `p. ${ev.pageNumber}` : 'Page unverified'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#202C35]">{ev.excerpt}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4">
              <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
                4. Redesigned Curriculum Evidence
              </h3>
              {rrtsEvidence.length === 0 ? (
                <p className="mt-2 text-xs italic text-[#737A78]">
                  No redesigned excerpt linked in illustrative sample.
                </p>
              ) : (
                <div className="mt-2 space-y-3">
                  {rrtsEvidence.map((ev) => (
                    <div key={ev.id} className="border-t border-[#E5E3DC] pt-2 first:border-t-0 first:pt-0">
                      <p className="font-mono-data text-[11px] text-[#202C35]">
                        {ev.unitLabel} · {ev.lessonLabel} · {ev.pageNumber ? `p. ${ev.pageNumber}` : 'Page unverified'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#202C35]">{ev.excerpt}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 5. Dimension-by-dimension comparison */}
          <section>
            <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              5. Dimension-by-Dimension Comparison
            </h3>
            <div className="mt-2 divide-y divide-[#E5E3DC] border border-[#E5E3DC]">
              {records.map((rec) => (
                <div
                  key={rec.id}
                  className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 ${
                    focusDimension === rec.dimension ? 'bg-[#EFEEE8]' : 'bg-white'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#202C35]">{DIM_LABELS[rec.dimension]}</p>
                    <p className="font-mono-data text-[11px] text-[#737A78]">
                      AI: {rec.aiSuggestedRating.replace(/_/g, ' ')} · Status: {rec.reviewStatus}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <RatingBadge rating={rec.rating} />
                    <select
                      aria-label={`Edit rating for ${DIM_LABELS[rec.dimension]}`}
                      value={rec.rating}
                      onChange={(e) =>
                        updateCodingRating(
                          rec.id,
                          e.target.value as RigorRating,
                          'Approved',
                          noteInput || `Updated ${DIM_LABELS[rec.dimension]} rating via evidence drawer.`
                        )
                      }
                      className="border border-[#E5E3DC] bg-[#F6F5F0] px-2 py-1 text-xs text-[#202C35]"
                    >
                      <option value="more_rigorous">More rigorous</option>
                      <option value="less_rigorous">Less rigorous</option>
                      <option value="no_change">No change</option>
                      <option value="new">New</option>
                      <option value="removed">Removed</option>
                      <option value="insufficient_evidence">Insufficient evidence</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Rating rationale & conflict rule */}
          <section className="border border-[#E5E3DC] bg-[#EFEEE8]/60 p-4">
            <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              6. Rating Rationale & Conflict Rule
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#202C35]">{activeRecord?.aiReasoning}</p>
            <p className="mt-2 font-mono-data text-[11px] text-[#737A78]">
              Conflict Rule Applied: {ruleExplanation}
            </p>
          </section>

          {/* 7. Source citations */}
          <section>
            <div className="flex items-center justify-between">
              <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
                7. Source Citations ({linkedEvidence.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/app/evidence');
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#202C35] underline decoration-[#C5B9A5]"
              >
                Open Evidence Library
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-2 space-y-2">
              {linkedEvidence.map((ev) => {
                const formatted = `${ev.curriculumName} (${ev.versionYear}). ${ev.documentTitle}, ${ev.unitLabel}, ${ev.lessonLabel}, ${
                  ev.pageNumber ? `p. ${ev.pageNumber}` : 'page unverified'
                }. [${ev.id}]`;
                return (
                  <div key={ev.id} className="flex flex-wrap items-center justify-between gap-2 border border-[#E5E3DC] p-3 text-xs">
                    <div>
                      <span className="font-mono-data font-medium text-[#202C35]">{ev.id}</span> ·{' '}
                      <span className="text-[#202C35]">{ev.documentTitle}</span>
                      <p className="mt-0.5 text-[#737A78]">
                        {ev.unitLabel} · {ev.lessonLabel} · {ev.pageNumber ? `p. ${ev.pageNumber}` : 'MISSING PAGE'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyCitation(ev.id, formatted)}
                        className="inline-flex items-center gap-1 border border-[#E5E3DC] px-2 py-1 text-[11px] hover:bg-[#F6F5F0]"
                      >
                        {copiedId === ev.id ? <Check className="h-3 w-3 text-[#2F684E]" /> : <Copy className="h-3 w-3" />}
                        {copiedId === ev.id ? 'Copied' : 'Copy'}
                      </button>
                      <button
                        type="button"
                        onClick={() => flagEvidenceForCorrection(ev.id, 'Flagged from Rigor Matrix drawer for source verification.')}
                        className="inline-flex items-center gap-1 border border-[#E5E3DC] px-2 py-1 text-[11px] text-[#8B422E] hover:bg-[#F7ECE8]"
                      >
                        <Flag className="h-3 w-3" />
                        {ev.flaggedForCorrection ? 'Flagged' : 'Flag'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 8. Reviewer decision */}
          <section>
            <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              8. Reviewer Decision & Note
            </h3>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add reviewer note for audit log..."
                className="flex-1 border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-1.5 text-xs text-[#202C35]"
              />
              {activeRecord && (
                <button
                  type="button"
                  onClick={() => {
                    updateCodingRating(
                      activeRecord.id,
                      activeRecord.rating,
                      'Approved',
                      noteInput || 'Reviewer approved dimension rating.'
                    );
                    setNoteInput('');
                  }}
                  className="bg-[#202C35] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#31414D]"
                >
                  Approve & Log
                </button>
              )}
            </div>
          </section>

          {/* 9. Revision history */}
          <section>
            <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              9. Revision History ({activeRecord?.revisions.length ?? 0})
            </h3>
            <div className="mt-2 space-y-2 border-l-2 border-[#E5E3DC] pl-3">
              {activeRecord?.revisions.map((rev) => (
                <div key={rev.id} className="text-xs">
                  <p className="font-mono-data text-[11px] text-[#737A78]">
                    {rev.timestamp} · {rev.actor}
                  </p>
                  <p className="text-[#202C35]">
                    {rev.previousRating} → <strong>{rev.newRating}</strong> — {rev.note}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
