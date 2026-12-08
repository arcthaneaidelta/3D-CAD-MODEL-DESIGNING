import { CheckCircle2, Download, Eye, FileSpreadsheet, FileText, MonitorPlay } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ReportSection } from '../../data/types';
import { calculateAgreementMetrics } from '../../lib/agreement';
import { buildMatrixExportRows, downloadMatrixCsv } from '../../lib/export-csv';
import { exportFinalReportPdf } from '../../lib/export-pdf';
import { downloadMatrixXlsx } from '../../lib/export-xlsx';
import {
  buildMatrixRows,
  computeEvidenceIntegrity,
  computeRigorDistribution,
} from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';

export default function ReportStudioPage() {
  const project = useRigorStore((s) => s.project);
  const reportCover = useRigorStore((s) => s.reportCover);
  const reportSections = useRigorStore((s) => s.reportSections);
  const constructs = useRigorStore((s) => s.constructs);
  const domains = useRigorStore((s) => s.domains);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const validationRecords = useRigorStore((s) => s.validationRecords);
  const documents = useRigorStore((s) => s.documents);
  const unitMatches = useRigorStore((s) => s.unitMatches);
  const findings = useRigorStore((s) => s.findings);
  const aiConfig = useRigorStore((s) => s.aiConfig);
  const readinessItems = useRigorStore((s) => s.readinessItems);

  const updateReportSection = useRigorStore((s) => s.updateReportSection);
  const updateReportCover = useRigorStore((s) => s.updateReportCover);
  const markDeliverableAction = useRigorStore((s) => s.markDeliverableAction);
  const logExportEvent = useRigorStore((s) => s.logExportEvent);

  const [activePageIdx, setActivePageIdx] = useState(0); // 0 = Cover, 1..8 = Sections
  const [previewMode, setPreviewMode] = useState(true);
  const [sheetsPreviewOpen, setSheetsPreviewOpen] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [xlsxBusy, setXlsxBusy] = useState(false);

  const matrixRows = useMemo(
    () => buildMatrixRows(constructs, domains, codingRecords, evidence),
    [constructs, domains, codingRecords, evidence]
  );
  const distribution = useMemo(() => computeRigorDistribution(matrixRows), [matrixRows]);
  const agreement = useMemo(() => calculateAgreementMetrics(validationRecords), [validationRecords]);
  const evidenceIntegrity = useMemo(
    () => computeEvidenceIntegrity(codingRecords, evidence),
    [codingRecords, evidence]
  );

  // Self-calculating deliverable readiness checklist
  const computedChecklist = useMemo(() => {
    const map: Record<string, boolean> = {
      'rd-framework': project.frameworkStatus === 'Approved (demo state)',
      'rd-corpus': documents.filter((d) => d.inventoryStatus === 'Reviewed').length >= 10,
      'rd-mapping': unitMatches.length >= 6,
      'rd-coding': codingRecords.length >= 30,
      'rd-validation': agreement.checklist.meetsMinimumPlan,
      'rd-cited': evidenceIntegrity.missingOrInvalid === 0,
      'rd-findings': findings.some((f) => f.publicationStatus === 'Approved'),
      'rd-limitations': reportSections.some((s) => s.id === 'sec-7' && s.content.trim().length > 40),
      'rd-appendix': reportSections.some((s) => s.id === 'sec-8' && s.content.trim().length > 30),
    };

    return readinessItems.map((item) => ({
      ...item,
      done: item.autoComputed ? Boolean(map[item.id]) : Boolean(item.manualOverride),
    }));
  }, [
    readinessItems,
    project.frameworkStatus,
    documents,
    unitMatches.length,
    codingRecords.length,
    agreement.checklist.meetsMinimumPlan,
    evidenceIntegrity.missingOrInvalid,
    findings,
    reportSections,
  ]);

  const readinessScore = Math.round(
    (computedChecklist.filter((c) => c.done).length / Math.max(computedChecklist.length, 1)) * 100
  );

  const activeSection = activePageIdx > 0 ? reportSections[activePageIdx - 1] : null;

  const handleExportPdf = async () => {
    setPdfBusy(true);
    try {
      await exportFinalReportPdf({
        cover: reportCover,
        sections: reportSections,
        constructs,
        domains,
        codingRecords,
        evidence,
        validationRecords,
        aiConfig,
      });
      markDeliverableAction('rd-report', true);
      logExportEvent('Final Report PDF', 'Generated 6–10 page illustrative PDF report with appendices.');
    } finally {
      setPdfBusy(false);
    }
  };

  const handleExportCsv = () => {
    const rows = buildMatrixExportRows(codingRecords, constructs, domains, evidence);
    downloadMatrixCsv(rows);
    markDeliverableAction('rd-matrix', true);
    logExportEvent('Rigor Matrix CSV', 'Downloaded rigor matrix CSV from Report Studio.');
  };

  const handleExportXlsx = async () => {
    setXlsxBusy(true);
    try {
      const rows = buildMatrixExportRows(codingRecords, constructs, domains, evidence);
      await downloadMatrixXlsx(rows);
      markDeliverableAction('rd-matrix', true);
      logExportEvent('Rigor Matrix XLSX', 'Downloaded rigor matrix XLSX from Report Studio.');
    } finally {
      setXlsxBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DC] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
            FINAL REPORT & DELIVERABLES STUDIO · CLIENT-FACING PROTOTYPE
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/app/presentation"
              className="inline-flex items-center gap-1.5 border border-[#E5E3DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#202C35] hover:bg-[#EFEEE8]"
            >
              <MonitorPlay className="h-3.5 w-3.5" />
              Executive Readout
            </Link>
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={pdfBusy}
              className="inline-flex items-center gap-1.5 bg-[#202C35] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#31414D] disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              {pdfBusy ? 'Typesetting PDF...' : 'Export 6–10 Page Report PDF'}
            </button>
          </div>
        </div>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
          External Report Preview & Deliverable Exports
        </h1>
        <p className="mt-1 text-sm text-[#737A78]">
          All sections, counts, charts, and citations pull directly from your active workspace dataset. Never presents illustrative output as actual Acelero findings.
        </p>
      </div>

      {/* Main Studio Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Navigation + Matrix Exports */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-[#E5E3DC] bg-white p-4 space-y-2">
            <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-2">
              <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
                Report Structure (Cover + 8 Sections)
              </span>
              <button
                type="button"
                onClick={() => setPreviewMode(!previewMode)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#202C35] underline"
              >
                <Eye className="h-3 w-3" />
                {previewMode ? 'Switch to Edit' : 'Switch to Preview'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActivePageIdx(0)}
              className={`block w-full border px-3 py-2 text-left text-xs ${
                activePageIdx === 0
                  ? 'border-[#202C35] bg-[#202C35] text-white'
                  : 'border-[#E5E3DC] bg-[#F6F5F0] hover:bg-[#EFEEE8]'
              }`}
            >
              Cover Page · {reportCover.title}
            </button>

            {reportSections.map((sec, i) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActivePageIdx(i + 1)}
                className={`block w-full border px-3 py-2 text-left text-xs ${
                  activePageIdx === i + 1
                    ? 'border-[#202C35] bg-[#202C35] text-white'
                    : 'border-[#E5E3DC] bg-[#F6F5F0] hover:bg-[#EFEEE8]'
                }`}
              >
                <span className="font-mono-data text-[10px] opacity-80">{sec.number}. </span>
                <span>{sec.title}</span>
              </button>
            ))}
          </div>

          {/* 18.5 Rigor Matrix Export & Google Sheets Preview */}
          <div className="border border-[#E5E3DC] bg-white p-4 space-y-3">
            <h2 className="font-serif-editorial text-lg text-[#202C35]">
              Rigor Matrix Export (Google Sheet Format)
            </h2>
            <p className="text-xs text-[#737A78]">
              Download client-side CSV or XLSX with autofilter headers and frozen construct columns.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1 border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-1.5 text-xs font-medium hover:bg-[#EFEEE8]"
              >
                <FileText className="h-3.5 w-3.5" /> CSV
              </button>
              <button
                type="button"
                onClick={handleExportXlsx}
                disabled={xlsxBusy}
                className="inline-flex items-center gap-1 bg-[#2F684E] px-3 py-1.5 text-xs font-medium text-white hover:brightness-95"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> {xlsxBusy ? 'Building...' : 'XLSX'}
              </button>
              <button
                type="button"
                onClick={() => setSheetsPreviewOpen(!sheetsPreviewOpen)}
                className="border border-[#E5E3DC] px-3 py-1.5 text-xs text-[#202C35] hover:bg-[#F6F5F0]"
              >
                {sheetsPreviewOpen ? 'Hide Sheets preview' : 'Google Sheets preview'}
              </button>
            </div>

            {sheetsPreviewOpen && (
              <div className="border border-[#DDD0B0] bg-[#F6F1E4] p-3 text-[11px] text-[#745B29] space-y-1.5">
                <p className="font-semibold">Local Google Sheets Schema Preview (Not Published)</p>
                <p>
                  No live Google Sheets OAuth integration is connected in this frontend-only demo. Use the downloadable XLSX file above to inspect the frozen-pane, filterable spreadsheet deliverable.
                </p>
                <p className="font-mono-data text-[10px]">
                  Columns: Domain | Construct | Dimension | Rating | Orig Ref | RRTS Ref | Rationale | Status
                </p>
              </div>
            )}
          </div>

          {/* 18.6 Deliverable Readiness Checklist */}
          <div className="border border-[#E5E3DC] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-editorial text-lg text-[#202C35]">Deliverable Readiness</h2>
              <span className="font-mono-data text-sm font-semibold text-[#26543F]">
                {readinessScore}%
              </span>
            </div>
            <div className="h-2 w-full bg-[#EFEEE8]">
              <div className="h-full bg-[#829589] transition-all" style={{ width: `${readinessScore}%` }} />
            </div>
            <ul className="space-y-1.5 text-xs">
              {computedChecklist.map((item) => (
                <li key={item.id} className="flex items-center gap-2">
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${item.done ? 'text-[#2F684E]' : 'text-[#C5B9A5]'}`}
                  />
                  <span className={item.done ? 'text-[#202C35]' : 'text-[#737A78]'}>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right: Typeset Publication Page Canvas */}
        <div className="lg:col-span-8">
          <div className="border border-[#C5B9A5] bg-white p-6 sm:p-10 shadow-sm min-h-[640px] flex flex-col justify-between">
            {activePageIdx === 0 ? (
              /* Editorial Report Cover */
              <div className="space-y-8">
                <div className="border-b border-[#E5E3DC] pb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-data text-[10px] uppercase tracking-wider text-[#8B422E]">
                    {reportCover.confidentiality}
                  </span>
                  <span className="font-mono-data text-[10px] text-[#737A78]">Cover Page</span>
                </div>

                {previewMode ? (
                  <div className="py-10 space-y-6">
                    <div className="h-1 w-20 bg-[#829589]" />
                    <h2 className="font-serif-editorial text-4xl text-[#202C35]">{reportCover.title}</h2>
                    <p className="font-serif-editorial text-xl italic text-[#737A78]">
                      {reportCover.subtitle}
                    </p>
                    <dl className="mt-8 grid gap-2 border-t border-[#E5E3DC] pt-6 text-xs text-[#202C35] sm:grid-cols-2">
                      <div>
                        <dt className="text-[#737A78]">Report Version</dt>
                        <dd className="font-mono-data mt-0.5">{reportCover.version}</dd>
                      </div>
                      <div>
                        <dt className="text-[#737A78]">Publication Date</dt>
                        <dd className="font-mono-data mt-0.5">{reportCover.publicationDate}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[#737A78]">Prepared By</dt>
                        <dd className="mt-0.5">{reportCover.reviewer}</dd>
                      </div>
                    </dl>
                  </div>
                ) : (
                  <div className="space-y-3 text-xs">
                    <label className="block">
                      <span className="font-medium">Cover Title</span>
                      <input
                        type="text"
                        value={reportCover.title}
                        onChange={(e) => updateReportCover({ title: e.target.value })}
                        className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2"
                      />
                    </label>
                    <label className="block">
                      <span className="font-medium">Subtitle</span>
                      <input
                        type="text"
                        value={reportCover.subtitle}
                        onChange={(e) => updateReportCover({ subtitle: e.target.value })}
                        className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2"
                      />
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-medium">Version</span>
                        <input
                          type="text"
                          value={reportCover.version}
                          onChange={(e) => updateReportCover({ version: e.target.value })}
                          className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2"
                        />
                      </label>
                      <label className="block">
                        <span className="font-medium">Publication Date</span>
                        <input
                          type="text"
                          value={reportCover.publicationDate}
                          onChange={(e) => updateReportCover({ publicationDate: e.target.value })}
                          className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="font-medium">Reviewer Placeholder</span>
                      <input
                        type="text"
                        value={reportCover.reviewer}
                        onChange={(e) => updateReportCover({ reviewer: e.target.value })}
                        className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2"
                      />
                    </label>
                  </div>
                )}

                <div className="border-t border-[#E5E3DC] pt-4 text-xs text-[#737A78]">
                  {reportCover.footer}
                </div>
              </div>
            ) : (
              activeSection && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3 font-mono-data text-[10px] text-[#737A78]">
                    <span>SECTION {activeSection.number} · ILLUSTRATIVE REPORT PREVIEW</span>
                    <span>Last edited: {activeSection.lastEdited}</span>
                  </div>

                  {previewMode ? (
                    <div className="space-y-5">
                      <h2 className="font-serif-editorial text-2xl text-[#202C35]">
                        {activeSection.number}. {activeSection.title}
                      </h2>
                      <div className="space-y-4 text-sm leading-relaxed text-[#202C35] whitespace-pre-line">
                        {activeSection.content}
                      </div>

                      {activeSection.includedChart === 'rigor_distribution' && (
                        <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4">
                          <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                            Embedded Chart · Illustrative Overall Construct Distribution
                          </p>
                          <div className="mt-3 h-44 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={distribution}>
                                <XAxis dataKey="short" tick={{ fontSize: 10 }} />
                                <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                                <Tooltip />
                                <Bar dataKey="count" barSize={24}>
                                  {distribution.map((d) => (
                                    <Cell key={d.key} fill={d.key === 'more_rigorous' ? '#2F684E' : '#829589'} />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      )}

                      {activeSection.evidenceRefs.length > 0 && (
                        <div className="border-t border-[#E5E3DC] pt-3 font-mono-data text-[11px] text-[#737A78]">
                          Cited Evidence IDs: {activeSection.evidenceRefs.join(', ')}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4 text-xs">
                      <label className="block">
                        <span className="font-medium">Editable Section Heading</span>
                        <input
                          type="text"
                          value={activeSection.title}
                          onChange={(e) =>
                            updateReportSection(activeSection.id, { title: e.target.value })
                          }
                          className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2"
                        />
                      </label>
                      <label className="block">
                        <span className="font-medium">Editable Section Content</span>
                        <textarea
                          rows={9}
                          value={activeSection.content}
                          onChange={(e) =>
                            updateReportSection(activeSection.id, { content: e.target.value })
                          }
                          className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] p-3 leading-relaxed"
                        />
                      </label>
                      <label className="block">
                        <span className="font-medium">Inserted Chart from Live Demo Data</span>
                        <select
                          value={activeSection.includedChart}
                          onChange={(e) =>
                            updateReportSection(activeSection.id, {
                              includedChart: e.target.value as ReportSection['includedChart'],
                            })
                          }
                          className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2"
                        >
                          <option value="none">No embedded chart</option>
                          <option value="rigor_distribution">Overall rigor distribution bar chart</option>
                          <option value="domain_comparison">Domain summary table</option>
                          <option value="validation_agreement">Validation agreement table</option>
                          <option value="differentiation_summary">Age differentiation summary</option>
                        </select>
                      </label>
                    </div>
                  )}
                </div>
              )
            )}

            {/* Page Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-[#E5E3DC] pt-4 text-xs">
              <button
                type="button"
                disabled={activePageIdx === 0}
                onClick={() => setActivePageIdx((p) => Math.max(0, p - 1))}
                className="border border-[#E5E3DC] px-3 py-1.5 disabled:opacity-40"
              >
                ← Previous page
              </button>
              <span className="font-mono-data text-[#737A78]">
                Page {activePageIdx + 1} of {reportSections.length + 1}
              </span>
              <button
                type="button"
                disabled={activePageIdx === reportSections.length}
                onClick={() => setActivePageIdx((p) => Math.min(reportSections.length, p + 1))}
                className="border border-[#E5E3DC] px-3 py-1.5 disabled:opacity-40"
              >
                Next page →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
