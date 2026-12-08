import { AlertTriangle, Check, Copy, FileText, Flag, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RatingBadge } from '../../components/ratings/RatingBadge';
import type { Evidence } from '../../data/types';
import { computeEvidenceIntegrity } from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';

export default function EvidenceLibraryPage() {
  const evidence = useRigorStore((s) => s.evidence);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const constructs = useRigorStore((s) => s.constructs);
  const addEvidenceAnnotation = useRigorStore((s) => s.addEvidenceAnnotation);
  const flagEvidenceForCorrection = useRigorStore((s) => s.flagEvidenceForCorrection);

  const [search, setSearch] = useState('');
  const [curriculumFilter, setCurriculumFilter] = useState<'all' | 'orig_rts' | 'rrts'>('all');
  const [integrityFilter, setIntegrityFilter] = useState<'all' | 'verified' | 'flagged'>('all');
  const [selectedEv, setSelectedEv] = useState<Evidence | null>(evidence[0] ?? null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [annotationDraft, setAnnotationDraft] = useState('');
  const [flagDraft, setFlagDraft] = useState('');

  const integrity = useMemo(
    () => computeEvidenceIntegrity(codingRecords, evidence),
    [codingRecords, evidence]
  );

  const filtered = useMemo(() => {
    return evidence.filter((ev) => {
      if (curriculumFilter !== 'all' && ev.curriculumId !== curriculumFilter) return false;
      const isBroken = !ev.isValidLink || ev.pageNumber === null || ev.flaggedForCorrection;
      if (integrityFilter === 'verified' && isBroken) return false;
      if (integrityFilter === 'flagged' && !isBroken) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          ev.id.toLowerCase().includes(q) ||
          ev.documentTitle.toLowerCase().includes(q) ||
          ev.excerpt.toLowerCase().includes(q) ||
          ev.unitLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [evidence, curriculumFilter, integrityFilter, search]);

  const formatCitation = (ev: Evidence) =>
    `${ev.curriculumName} (${ev.versionYear}). ${ev.documentTitle}. ${ev.unitLabel}, ${ev.lessonLabel}, ${
      ev.pageNumber ? `p. ${ev.pageNumber}` : 'page unverified'
    }. [${ev.id} — Illustrative Demo]`;

  const handleCopy = (ev: Evidence) => {
    navigator.clipboard?.writeText(formatCitation(ev));
    setCopiedId(ev.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const relatedCoding = useMemo(() => {
    if (!selectedEv) return [];
    return codingRecords.filter((c) => c.evidenceIds.includes(selectedEv.id));
  }, [codingRecords, selectedEv]);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E5E3DC] pb-5">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          EVIDENCE LIBRARY & CITATION EXPLORER · TRUST LAYER
        </span>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif-editorial text-3xl text-[#202C35]">
              Source Citations & Integrity Verification
            </h1>
            <p className="mt-1 text-sm text-[#737A78]">
              Every finalized rating requires a valid document and page reference. Missing citations or unverified links are automatically flagged and excluded from verified evidence.
            </p>
          </div>
          <div className="border border-[#E5E3DC] bg-white px-4 py-2 text-xs">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">Evidence Coverage</span>
            <p className="font-mono-data text-base font-medium text-[#202C35]">
              {integrity.coveragePct}% ({integrity.citedValid}/{integrity.totalRatings} ratings verified)
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="grid gap-3 border border-[#E5E3DC] bg-white p-4 sm:grid-cols-4">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#737A78]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search evidence ID, unit, or excerpt..."
            className="w-full border border-[#E5E3DC] bg-[#F6F5F0] py-2 pl-8 pr-3 text-xs"
          />
        </div>
        <select
          aria-label="Filter evidence by curriculum"
          value={curriculumFilter}
          onChange={(e) => setCurriculumFilter(e.target.value as 'all' | 'orig_rts' | 'rrts')}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
        >
          <option value="all">Both curricula</option>
          <option value="orig_rts">Original Ready to Shine</option>
          <option value="rrts">Reimagined Ready to Shine</option>
        </select>
        <select
          aria-label="Filter by citation integrity"
          value={integrityFilter}
          onChange={(e) => setIntegrityFilter(e.target.value as 'all' | 'verified' | 'flagged')}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs"
        >
          <option value="all">All citations ({evidence.length})</option>
          <option value="verified">Verified only</option>
          <option value="flagged">Missing / flagged only</option>
        </select>
      </div>

      {/* Repository + Viewer Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-6">
          {filtered.map((ev) => {
            const con = constructs.find((c) => c.id === ev.constructId);
            const hasIssue = !ev.isValidLink || ev.pageNumber === null || ev.flaggedForCorrection;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => {
                  setSelectedEv(ev);
                  setAnnotationDraft(ev.reviewerNotes);
                }}
                className={`block w-full border p-4 text-left transition-colors ${
                  selectedEv?.id === ev.id
                    ? 'border-[#202C35] bg-white'
                    : hasIssue
                    ? 'border-[#DFBCB0] bg-[#F7ECE8]/40 hover:bg-white'
                    : 'border-[#E5E3DC] bg-[#F6F5F0]/70 hover:bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-data text-[11px] font-medium text-[#202C35]">
                    {ev.id} · {ev.unitLabel} · {ev.pageNumber ? `p. ${ev.pageNumber}` : 'MISSING PAGE'}
                  </span>
                  <RatingBadge rating={ev.associatedRating} compact />
                </div>
                <p className="mt-1 text-xs font-medium text-[#737A78]">
                  {ev.curriculumName} · {con?.name ?? ev.constructId}
                </p>
                <p className="mt-2 line-clamp-2 text-xs text-[#202C35]">{ev.excerpt}</p>
                {hasIssue && (
                  <p className="mt-2 inline-flex items-center gap-1 font-mono-data text-[10px] text-[#8B422E]">
                    <AlertTriangle className="h-3 w-3" />
                    {ev.flagReason || 'Missing page reference — excluded from verified evidence'}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* 15.2 Evidence Viewer */}
        <div className="border border-[#E5E3DC] bg-white p-6 lg:col-span-6">
          {selectedEv ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E3DC] pb-4">
                <div>
                  <span className="font-mono-data text-[10px] uppercase text-[#829589]">
                    Citation Record · {selectedEv.id}
                  </span>
                  <h2 className="mt-1 font-serif-editorial text-xl text-[#202C35]">
                    {selectedEv.documentTitle}
                  </h2>
                  <p className="mt-1 font-mono-data text-xs text-[#737A78]">
                    {selectedEv.curriculumName} ({selectedEv.versionYear}) · {selectedEv.unitLabel} ·{' '}
                    {selectedEv.lessonLabel} ·{' '}
                    {selectedEv.pageNumber ? `Page ${selectedEv.pageNumber}` : 'Page Unverified'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(selectedEv)}
                  className="inline-flex items-center gap-1.5 border border-[#202C35] bg-white px-3 py-1.5 text-xs font-medium text-[#202C35] hover:bg-[#F6F5F0]"
                >
                  {copiedId === selectedEv.id ? (
                    <Check className="h-3.5 w-3.5 text-[#2F684E]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedId === selectedEv.id ? 'Citation copied' : 'Copy citation'}
                </button>
              </div>

              {/* Simulated Source Page Passage */}
              <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4">
                <div className="flex items-center gap-1.5 font-mono-data text-[10px] uppercase text-[#737A78]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Highlighted Passage (Illustrative Source Page)</span>
                </div>
                <p className="mt-2 border-l-2 border-[#829589] bg-white p-3 text-xs leading-relaxed text-[#202C35]">
                  {selectedEv.excerpt}
                </p>
              </div>

              {/* Related coding decisions */}
              <div>
                <h3 className="font-mono-data text-[10px] uppercase text-[#737A78]">
                  Ratings Using This Evidence ({relatedCoding.length})
                </h3>
                <div className="mt-2 space-y-1.5">
                  {relatedCoding.map((rc) => {
                    const con = constructs.find((c) => c.id === rc.constructId);
                    return (
                      <div key={rc.id} className="flex items-center justify-between border border-[#E5E3DC] px-3 py-2 text-xs">
                        <span>
                          {con?.name} · <span className="font-mono-data text-[#737A78]">{rc.dimension}</span>
                        </span>
                        <RatingBadge rating={rc.rating} compact />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reviewer annotation */}
              <div className="space-y-2 border-t border-[#E5E3DC] pt-4">
                <label className="block font-mono-data text-[10px] uppercase text-[#737A78]">
                  Reviewer Annotation
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={annotationDraft}
                    onChange={(e) => setAnnotationDraft(e.target.value)}
                    placeholder="Add or update annotation..."
                    className="flex-1 border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => addEvidenceAnnotation(selectedEv.id, annotationDraft)}
                    className="bg-[#202C35] px-3 py-1.5 text-xs font-medium text-white"
                  >
                    Save note
                  </button>
                </div>
              </div>

              {/* Flag citation for correction */}
              <div className="space-y-2 border-t border-[#E5E3DC] pt-4">
                <label className="block font-mono-data text-[10px] uppercase text-[#8B422E]">
                  Flag Citation for Correction
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={flagDraft}
                    onChange={(e) => setFlagDraft(e.target.value)}
                    placeholder="Reason (e.g., Verify exact page anchor in PDF)..."
                    className="flex-1 border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      flagEvidenceForCorrection(
                        selectedEv.id,
                        flagDraft.trim() || 'Flagged for page verification.'
                      );
                      setFlagDraft('');
                    }}
                    className="inline-flex items-center gap-1 border border-[#DFBCB0] bg-[#F7ECE8] px-3 py-1.5 text-xs font-medium text-[#8B422E]"
                  >
                    <Flag className="h-3 w-3" />
                    Flag
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#737A78]">Select an evidence record to inspect its citation and source passage.</p>
          )}
        </div>
      </div>
    </div>
  );
}
