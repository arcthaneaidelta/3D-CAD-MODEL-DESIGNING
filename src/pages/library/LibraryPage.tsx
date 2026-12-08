import { AlertCircle, CheckCircle2, FileText, Flag, Search, Trash2, Upload, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ConfirmDialog } from '../../components/dialogs/ConfirmDialog';
import type { SourceDocument } from '../../data/types';
import { useRigorStore } from '../../store/useRigorStore';

export default function LibraryPage() {
  const documents = useRigorStore((s) => s.documents);
  const updateDocumentStatus = useRigorStore((s) => s.updateDocumentStatus);
  const addLocalDocument = useRigorStore((s) => s.addLocalDocument);
  const deleteLocalDocument = useRigorStore((s) => s.deleteLocalDocument);

  const [curriculumFilter, setCurriculumFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [ageFilter, setAgeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [showMissingOnly, setShowMissingOnly] = useState(false);

  const [viewerDoc, setViewerDoc] = useState<SourceDocument | null>(null);
  const [viewerPageIdx, setViewerPageIdx] = useState(0);
  const [zoomPct, setZoomPct] = useState(100);
  const [selectedHighlight, setSelectedHighlight] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const filteredDocs = useMemo(() => {
    return documents
      .filter((doc) => {
        if (showMissingOnly && doc.inventoryStatus !== 'Missing placeholder') return false;
        if (curriculumFilter !== 'all' && doc.curriculumId !== curriculumFilter) return false;
        if (yearFilter !== 'all' && doc.year !== yearFilter) return false;
        if (ageFilter !== 'all' && doc.ageGroup !== ageFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            doc.title.toLowerCase().includes(q) ||
            doc.category.toLowerCase().includes(q) ||
            doc.unitIdentifier.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) =>
        sortAsc ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title)
      );
  }, [documents, curriculumFilter, yearFilter, ageFilter, searchQuery, sortAsc, showMissingOnly]);

  const handleLocalFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const newDoc: SourceDocument = {
      id: `doc-local-${Date.now()}`,
      curriculumId: 'supporting',
      collectionGroup: 'Local Preview Uploads (Not Transmitted)',
      title: `${file.name} (Local Preview Only)`,
      version: 'Local Session',
      year: '2025–2026',
      ageGroup: 'Reference',
      category: 'Local PDF metadata preview',
      unitIdentifier: `LOCAL-${String(documents.length + 1).padStart(2, '0')}`,
      pageCount: 1,
      inventoryStatus: 'Cataloged',
      lastReviewedDate: new Date().toISOString().slice(0, 10),
      previewSummary: `Client-side metadata preview (${sizeKb} KB, type: ${file.type || 'application/pdf'}). No file bytes were uploaded to any server.`,
      isLocalUpload: true,
      localFileSizeKb: sizeKb,
      pages: [
        {
          pageNumber: 1,
          sectionTitle: 'Local Metadata Preview',
          heading: file.name,
          paragraphs: [
            `File name: ${file.name}`,
            `File size: ${sizeKb} KB · MIME: ${file.type || 'application/pdf'}`,
            'Privacy guarantee: In this frontend-only demonstration, local files are inspected purely in browser memory and never uploaded externally.',
          ],
          highlightablePassages: [],
        },
      ],
    };
    addLocalDocument(newDoc);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E5E3DC] pb-5">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          CURRICULUM LIBRARY & CORPUS INVENTORY
        </span>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif-editorial text-3xl text-[#202C35]">
              Source Materials & Document Inventory
            </h1>
            <p className="mt-1 text-sm text-[#737A78]">
              Covers Original Ready to Shine (PY24-25), Reimagined Ready to Shine (PY25-26 Units 00–12 & ALFA), and Supporting Materials using illustrative placeholders.
            </p>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 border border-[#202C35] bg-white px-4 py-2 text-xs font-medium text-[#202C35] hover:bg-[#EFEEE8]">
            <Upload className="h-3.5 w-3.5" />
            <span>Preview local PDF (no upload)</span>
            <input type="file" accept=".pdf,application/pdf" onChange={handleLocalFileUpload} className="sr-only" />
          </label>
        </div>
      </div>

      {/* Filters & Controls */}
      <div className="grid gap-3 border border-[#E5E3DC] bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#737A78]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search document, category, or unit ID..."
            aria-label="Search documents"
            className="w-full border border-[#E5E3DC] bg-[#F6F5F0] py-2 pl-8 pr-3 text-xs text-[#202C35]"
          />
        </div>

        <select
          aria-label="Filter by curriculum"
          value={curriculumFilter}
          onChange={(e) => setCurriculumFilter(e.target.value)}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs text-[#202C35]"
        >
          <option value="all">All curricula</option>
          <option value="orig_rts">Original RTS (PY24-25)</option>
          <option value="rrts">Reimagined RTS (PY25-26)</option>
          <option value="supporting">Supporting materials</option>
        </select>

        <select
          aria-label="Filter by year"
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs text-[#202C35]"
        >
          <option value="all">All program years</option>
          <option value="2024–2025">2024–2025</option>
          <option value="2025–2026">2025–2026</option>
        </select>

        <select
          aria-label="Filter by age group"
          value={ageFilter}
          onChange={(e) => setAgeFilter(e.target.value)}
          className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs text-[#202C35]"
        >
          <option value="all">All age groups</option>
          <option value="Age 3">Age 3</option>
          <option value="Age 4 / 4K">Age 4 / 4K</option>
          <option value="Mixed-Age">Mixed-Age</option>
          <option value="Preschool (All)">Preschool (All)</option>
          <option value="Reference">Reference</option>
        </select>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSortAsc(!sortAsc)}
            className="flex-1 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-2 text-xs font-medium text-[#202C35] hover:bg-[#EFEEE8]"
          >
            Sort: {sortAsc ? 'A → Z' : 'Z → A'}
          </button>
          <button
            type="button"
            onClick={() => setShowMissingOnly(!showMissingOnly)}
            className={`border px-2.5 py-2 text-xs font-medium ${
              showMissingOnly
                ? 'border-[#A96F58] bg-[#F7ECE8] text-[#8B422E]'
                : 'border-[#E5E3DC] bg-white text-[#737A78]'
            }`}
            title="Show missing-material placeholders"
          >
            Missing
          </button>
        </div>
      </div>

      {/* Document Inventory Grid */}
      {filteredDocs.length === 0 ? (
        <div className="border border-[#E5E3DC] bg-white p-10 text-center">
          <p className="font-serif-editorial text-lg text-[#202C35]">No documents match your active filters.</p>
          <p className="mt-1 text-xs text-[#737A78]">
            Clear search or reset curriculum filters to inspect the full illustrative corpus.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredDocs.map((doc) => {
            const isMissing = doc.inventoryStatus === 'Missing placeholder';
            return (
              <div
                key={doc.id}
                className={`flex flex-col justify-between border bg-white p-4 ${
                  isMissing ? 'border-[#DFBCB0] bg-[#F7ECE8]/35' : 'border-[#E5E3DC]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
                      {doc.unitIdentifier} · {doc.version}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono-data text-[10px] ${
                        doc.inventoryStatus === 'Reviewed'
                          ? 'border-[#B9D2C4] bg-[#EBF3EE] text-[#26543F]'
                          : doc.inventoryStatus === 'Needs attention'
                          ? 'border-[#DDD0B0] bg-[#F6F1E4] text-[#745B29]'
                          : isMissing
                          ? 'border-[#DFBCB0] bg-[#F7ECE8] text-[#8B422E]'
                          : 'border-[#E5E3DC] bg-[#F6F5F0] text-[#737A78]'
                      }`}
                    >
                      {doc.inventoryStatus}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif-editorial text-lg leading-snug text-[#202C35]">
                    {doc.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#737A78]">
                    {doc.category} · {doc.ageGroup} · {doc.pageCount} pp. (illustrative)
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#202C35]">{doc.previewSummary}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E3DC] pt-3">
                  <span className="font-mono-data text-[10px] text-[#737A78]">
                    Reviewed: {doc.lastReviewedDate}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {!isMissing && (
                      <button
                        type="button"
                        onClick={() => {
                          setViewerDoc(doc);
                          setViewerPageIdx(0);
                          setSelectedHighlight(null);
                        }}
                        className="inline-flex items-center gap-1 border border-[#202C35] bg-[#202C35] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#31414D]"
                      >
                        <FileText className="h-3 w-3" />
                        Open viewer
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => updateDocumentStatus(doc.id, 'Reviewed')}
                      className="border border-[#E5E3DC] p-1.5 text-[#2F684E] hover:bg-[#EBF3EE]"
                      title="Mark as reviewed"
                      aria-label="Mark document as reviewed"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateDocumentStatus(doc.id, 'Needs attention')}
                      className="border border-[#E5E3DC] p-1.5 text-[#A96F58] hover:bg-[#F7ECE8]"
                      title="Flag as needing attention"
                      aria-label="Flag document as needing attention"
                    >
                      <Flag className="h-3.5 w-3.5" />
                    </button>
                    {doc.isLocalUpload && (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(doc.id)}
                        className="border border-[#E5E3DC] p-1.5 text-[#8B422E] hover:bg-[#F7ECE8]"
                        title="Delete local upload entry"
                        aria-label="Delete local upload entry"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Two-Column Simulated Document Viewer Modal */}
      {viewerDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202C35]/45 p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Document Viewer"
        >
          <div className="flex h-[90vh] w-full max-w-5xl flex-col border border-[#E5E3DC] bg-white">
            <div className="flex items-center justify-between border-b border-[#E5E3DC] bg-[#F6F5F0] px-5 py-3">
              <div>
                <span className="font-mono-data text-[10px] uppercase text-[#745B29]">
                  ILLUSTRATIVE PLACEHOLDER VIEWER · {viewerDoc.unitIdentifier}
                </span>
                <h3 className="font-serif-editorial text-lg text-[#202C35]">{viewerDoc.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomPct((z) => Math.max(80, z - 10))}
                  className="border border-[#E5E3DC] bg-white p-1.5 text-[#202C35]"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono-data text-xs">{zoomPct}%</span>
                <button
                  type="button"
                  onClick={() => setZoomPct((z) => Math.min(130, z + 10))}
                  className="border border-[#E5E3DC] bg-white p-1.5 text-[#202C35]"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewerDoc(null)}
                  className="ml-2 border border-[#E5E3DC] bg-white p-1.5 text-[#737A78] hover:text-[#202C35]"
                  aria-label="Close document viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid flex-1 overflow-hidden md:grid-cols-12">
              {/* Left: Page thumbnails & metadata */}
              <div className="border-b border-[#E5E3DC] bg-[#F6F5F0] p-4 overflow-y-auto md:col-span-4 md:border-b-0 md:border-r">
                <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                  Document Metadata
                </p>
                <dl className="mt-2 space-y-1 text-xs">
                  <div>
                    <dt className="inline text-[#737A78]">Collection: </dt>
                    <dd className="inline text-[#202C35]">{viewerDoc.collectionGroup}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[#737A78]">Age track: </dt>
                    <dd className="inline text-[#202C35]">{viewerDoc.ageGroup}</dd>
                  </div>
                </dl>

                <p className="mt-5 font-mono-data text-[10px] uppercase text-[#737A78]">
                  Simulated Pages ({viewerDoc.pages.length})
                </p>
                <div className="mt-2 space-y-2">
                  {viewerDoc.pages.map((p, idx) => (
                    <button
                      key={p.pageNumber}
                      type="button"
                      onClick={() => setViewerPageIdx(idx)}
                      className={`w-full border p-2.5 text-left text-xs ${
                        viewerPageIdx === idx
                          ? 'border-[#202C35] bg-white font-medium'
                          : 'border-[#E5E3DC] bg-[#EFEEE8]/60 hover:bg-white'
                      }`}
                    >
                      <span className="font-mono-data text-[10px] text-[#829589]">
                        Page {p.pageNumber}
                      </span>
                      <p className="mt-0.5 text-[#202C35]">{p.sectionTitle}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Simulated PDF Page */}
              <div className="overflow-y-auto bg-[#EFEEE8]/50 p-6 md:col-span-8">
                {viewerDoc.pages[viewerPageIdx] ? (
                  <div
                    className="mx-auto max-w-xl border border-[#E5E3DC] bg-white p-8 shadow-sm transition-transform"
                    style={{ fontSize: `${zoomPct}%` }}
                  >
                    <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3 font-mono-data text-[10px] text-[#737A78]">
                      <span>{viewerDoc.unitIdentifier}</span>
                      <span>Page {viewerDoc.pages[viewerPageIdx].pageNumber}</span>
                    </div>
                    <h4 className="mt-4 font-serif-editorial text-xl text-[#202C35]">
                      {viewerDoc.pages[viewerPageIdx].heading}
                    </h4>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#202C35]">
                      {viewerDoc.pages[viewerPageIdx].paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    {viewerDoc.pages[viewerPageIdx].highlightablePassages.length > 0 && (
                      <div className="mt-6 border-t border-[#E5E3DC] pt-4">
                        <p className="font-mono-data text-[10px] uppercase text-[#829589]">
                          Highlightable Citation Anchors
                        </p>
                        <div className="mt-2 space-y-2">
                          {viewerDoc.pages[viewerPageIdx].highlightablePassages.map((hl) => (
                            <button
                              key={hl.id}
                              type="button"
                              onClick={() => setSelectedHighlight(hl.id)}
                              className={`block w-full border p-2.5 text-left text-xs ${
                                selectedHighlight === hl.id
                                  ? 'border-[#829589] bg-[#EBF3EE]'
                                  : 'border-[#E5E3DC] bg-[#F6F5F0] hover:bg-[#EFEEE8]'
                              }`}
                            >
                              <span className="font-mono-data text-[10px] text-[#737A78]">
                                Anchor: {hl.citationAnchor}
                              </span>
                              <p className="mt-1 text-[#202C35]">{hl.text}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-center text-xs text-[#737A78]">
                    <AlertCircle className="h-6 w-6 text-[#A96F58]" />
                    <p className="mt-2">No simulated pages attached to this missing placeholder.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={pendingDeleteId !== null}
        title="Delete local document entry?"
        description="Remove this local PDF metadata preview from the demo corpus inventory?"
        confirmLabel="Delete entry"
        onConfirm={() => {
          if (pendingDeleteId) deleteLocalDocument(pendingDeleteId);
          setPendingDeleteId(null);
        }}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
}
