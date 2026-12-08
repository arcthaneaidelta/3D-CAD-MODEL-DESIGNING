import type {
  AIModelConfig,
  CodingRecord,
  Construct,
  Domain,
  Evidence,
  FrameworkDimension,
  Project,
  ReportCoverMeta,
  ReportSection,
  ValidationRecord,
} from '../data/types';
import { calculateAgreementMetrics } from './agreement';
import { buildMatrixRows, computeRigorDistribution } from '../store/selectors';

export async function exportFrameworkPdf(params: {
  project: Project;
  dimensions: FrameworkDimension[];
}) {
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');

  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const margin = 52;
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(32, 44, 53);
  doc.text('RigorLens — Proposed Curriculum Rigor Framework', margin, 64);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(169, 111, 88);
  doc.text(`DEMO DATA — NOT ACTUAL ACELERO FINDINGS | Version ${params.project.frameworkVersion} (${params.project.frameworkStatus})`, margin, 84);

  doc.setDrawColor(229, 227, 220);
  doc.line(margin, 94, pageWidth - margin, 94);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(32, 44, 53);
  doc.text('1. Rigor Definition & Purpose', margin, 118);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const introText = doc.splitTextToSize(
    'Curriculum rigor is defined across five analytical dimensions rather than a single unanchored score. Every rating must cite a specific source document, unit, lesson (when available), and page number. Incomplete comparisons are classified separately as Insufficient evidence and never conflated with No change.',
    pageWidth - margin * 2
  );
  doc.text(introText, margin, 134);

  autoTable(doc, {
    startY: 184,
    margin: { left: margin, right: margin },
    head: [['#', 'Dimension', 'Definition', 'Indicators', 'Evidence Requirement']],
    body: params.dimensions.map((d) => [
      String(d.number),
      d.name,
      d.definition,
      d.indicators.join('; '),
      d.evidenceRequirement,
    ]),
    styles: { font: 'helvetica', fontSize: 8.5, textColor: [32, 44, 53], cellPadding: 6 },
    headStyles: { fillColor: [32, 44, 53], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [246, 245, 240] },
  });

  const afterDimY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 24;

  autoTable(doc, {
    startY: afterDimY,
    margin: { left: margin, right: margin },
    head: [['Code', 'Rating Category', 'Operational Rule']],
    body: [
      ['MR', 'More rigorous', 'Redesigned curriculum demonstrates stronger evidence on the defined dimension.'],
      ['LR', 'Less rigorous', 'Redesigned curriculum demonstrates reduced evidence on the defined dimension.'],
      ['NC', 'No change', 'Available evidence indicates comparable expectations and instructional treatment.'],
      ['NEW', 'New', 'Construct or content appears in redesigned curriculum without an identified counterpart.'],
      ['REM', 'Removed', 'Content present in original curriculum has no identified counterpart in redesigned curriculum.'],
      ['IE', 'Insufficient evidence', 'Incomplete or ambiguous source evidence; held separate from No change.'],
    ],
    styles: { font: 'helvetica', fontSize: 8.5, textColor: [32, 44, 53], cellPadding: 6 },
    headStyles: { fillColor: [130, 149, 137], textColor: [255, 255, 255] },
  });

  const afterScaleY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 22;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('Sampling Approach & Limitations (Illustrative Prototype)', margin, afterScaleY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const lim = doc.splitTextToSize(
    'Sampling pairs matched units across Original Ready to Shine (PY24-25) and Reimagined Ready to Shine (PY25-26), with at least two units per curriculum independently hand-coded across literacy and mathematics. Prototype indicators shown here are proposed for review and do not represent Acelero-approved standards or actual curriculum findings.',
    pageWidth - margin * 2
  );
  doc.text(lim, margin, afterScaleY + 16);

  doc.save('rigorlens-framework-proposal-demo.pdf');
}

export async function exportValidationPdf(records: ValidationRecord[]) {
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');

  const metrics = calculateAgreementMetrics(records);
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const margin = 52;
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(32, 44, 53);
  doc.text('RigorLens — Independent Validation Summary', margin, 60);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(169, 111, 88);
  doc.text('DEMO DATA — NOT ACTUAL ACELERO FINDINGS | Simple Percentage Agreement Only (No Fabricated Kappa)', margin, 78);

  doc.setTextColor(32, 44, 53);
  doc.setFontSize(10);
  doc.text(
    `AI Samples: ${metrics.totalAiSampleCount}   |   Blind Hand-Coded: ${metrics.totalHandCodedCount}   |   Exact Matches: ${metrics.exactMatches}   |   Overall Agreement: ${metrics.overallAgreementPct}%   |   Unresolved: ${metrics.unresolvedDisagreements}`,
    margin,
    106
  );

  autoTable(doc, {
    startY: 124,
    margin: { left: margin, right: margin },
    head: [['Unit', 'Subject', 'Dimension', 'AI Rating', 'Human Rating', 'Status', 'Adjudicated Note']],
    body: records.map((r) => [
      r.unitLabel,
      r.subject,
      r.dimension,
      r.humanRating ? r.aiRating : '[Hidden pending blind coding]',
      r.humanRating ?? 'Pending',
      r.resolutionStatus,
      r.methodologicalNote || r.humanNotes || '—',
    ]),
    styles: { font: 'helvetica', fontSize: 8, textColor: [32, 44, 53], cellPadding: 5 },
    headStyles: { fillColor: [32, 44, 53], textColor: [255, 255, 255] },
  });

  const endY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 20;
  doc.setFontSize(8.5);
  const note = doc.splitTextToSize(
    'Limitations: Agreement is calculated strictly as (Exact matches / Total paired ratings) × 100 on the illustrative local dataset. Small illustrative sample sizes do not establish population-level statistical reliability.',
    pageWidth - margin * 2
  );
  doc.text(note, margin, endY);

  doc.save('rigorlens-validation-summary-demo.pdf');
}

export async function exportFinalReportPdf(params: {
  cover: ReportCoverMeta;
  sections: ReportSection[];
  constructs: Construct[];
  domains: Domain[];
  codingRecords: CodingRecord[];
  evidence: Evidence[];
  validationRecords: ValidationRecord[];
  aiConfig: AIModelConfig;
}) {
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');

  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const margin = 56;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const usableWidth = pageWidth - margin * 2;

  const matrixRows = buildMatrixRows(params.constructs, params.domains, params.codingRecords, params.evidence);
  const distribution = computeRigorDistribution(matrixRows);
  const agreement = calculateAgreementMetrics(params.validationRecords);

  // Page 1: Editorial Cover Page
  doc.setFillColor(246, 245, 240);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  doc.setDrawColor(197, 185, 165);
  doc.setLineWidth(1);
  doc.line(margin, 90, pageWidth - margin, 90);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(169, 111, 88);
  doc.text(params.cover.confidentiality, margin, 74);

  doc.setFont('times', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(32, 44, 53);
  doc.text(params.cover.title, margin, 180);

  doc.setFont('times', 'italic');
  doc.setFontSize(17);
  doc.setTextColor(115, 122, 120);
  doc.text(params.cover.subtitle, margin, 212);

  doc.setDrawColor(130, 149, 137);
  doc.setLineWidth(2);
  doc.line(margin, 240, margin + 120, 240);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(32, 44, 53);
  doc.text(`Version: ${params.cover.version}`, margin, 285);
  doc.text(`Publication Date: ${params.cover.publicationDate}`, margin, 305);
  doc.text(`Prepared by: ${params.cover.reviewer}`, margin, 325);
  doc.text(`Framework: ${params.aiConfig.frameworkVersion} · Prompt Set: ${params.aiConfig.promptVersion}`, margin, 345);

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(229, 227, 220);
  doc.rect(margin, 410, usableWidth, 110, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('ILLUSTRATIVE PROTOTYPE NOTICE', margin + 16, 434);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const disclaimer = doc.splitTextToSize(
    'This report is generated from RigorLens deterministic demonstration data to preview formatting, citation traceability, and analytical structure. It does not contain actual Ready to Shine or Reimagined Ready to Shine curriculum passages or findings.',
    usableWidth - 32
  );
  doc.text(disclaimer, margin + 16, 454);

  doc.setFontSize(9);
  doc.setTextColor(115, 122, 120);
  doc.text(params.cover.footer, margin, pageHeight - 54);

  // Content Pages (Sections 1-7 on dedicated structured pages -> ~7-9 pages total with cover + appendices)
  params.sections.forEach((sec, idx) => {
    doc.addPage();
    let y = 76;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(130, 149, 137);
    doc.text(`SECTION ${sec.number}`, margin, y);
    y += 20;

    doc.setFont('times', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(32, 44, 53);
    doc.text(sec.title, margin, y);
    y += 14;

    doc.setDrawColor(229, 227, 220);
    doc.line(margin, y, pageWidth - margin, y);
    y += 22;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(32, 44, 53);
    const paragraphs = sec.content.split('\n\n');
    paragraphs.forEach((p) => {
      const lines = doc.splitTextToSize(p, usableWidth);
      if (y + lines.length * 14 > pageHeight - 90) {
        doc.addPage();
        y = 76;
      }
      doc.text(lines, margin, y);
      y += lines.length * 14 + 10;
    });

    // Draw vector bar chart with jsPDF primitives when requested
    if (sec.includedChart === 'rigor_distribution') {
      y += 8;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Figure 1. Illustrative Overall Construct Rigor Distribution (n = ' + matrixRows.length + ')', margin, y);
      y += 16;

      const maxCount = Math.max(...distribution.map((d) => d.count), 1);
      distribution.forEach((item) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(32, 44, 53);
        doc.text(`${item.label} (${item.short})`, margin, y + 10);
        const barX = margin + 150;
        const barW = (item.count / maxCount) * 260;
        doc.setFillColor(239, 238, 232);
        doc.rect(barX, y, 260, 12, 'F');
        doc.setFillColor(item.key === 'less_rigorous' || item.key === 'removed' ? 169 : 130, item.key === 'less_rigorous' || item.key === 'removed' ? 111 : 149, item.key === 'less_rigorous' || item.key === 'removed' ? 88 : 137);
        doc.rect(barX, y, Math.max(barW, 2), 12, 'F');
        doc.text(String(item.count), barX + 270, y + 10);
        y += 20;
      });
    }

    if (sec.includedChart === 'domain_comparison') {
      autoTable(doc, {
        startY: y + 8,
        margin: { left: margin, right: margin },
        head: [['Domain', 'Construct', 'Overall Summary', 'Review Status']],
        body: matrixRows.map((r) => [r.domain.name, r.construct.name, r.overallRating.replace(/_/g, ' '), r.reviewStatus]),
        styles: { font: 'helvetica', fontSize: 8, textColor: [32, 44, 53], cellPadding: 4.5 },
        headStyles: { fillColor: [32, 44, 53], textColor: [255, 255, 255] },
      });
      y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 16;
    }

    if (sec.includedChart === 'validation_agreement') {
      autoTable(doc, {
        startY: y + 8,
        margin: { left: margin, right: margin },
        head: [['Category', 'Paired Ratings', 'Exact Matches', 'Agreement %']],
        body: [
          ['Overall Validation Sample', String(agreement.totalHandCodedCount), String(agreement.exactMatches), `${agreement.overallAgreementPct}%`],
          ...agreement.bySubject.map((s) => [s.label, String(s.total), String(s.matches), `${s.pct}%`]),
          ...agreement.byCurriculum.map((c) => [c.curriculum, String(c.total), String(c.matches), `${c.pct}%`]),
        ],
        styles: { font: 'helvetica', fontSize: 8.5, textColor: [32, 44, 53], cellPadding: 5 },
        headStyles: { fillColor: [130, 149, 137], textColor: [255, 255, 255] },
      });
      y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 16;
    }

    // Appendix Evidence Index on last section
    if (idx === params.sections.length - 1) {
      autoTable(doc, {
        startY: y + 8,
        margin: { left: margin, right: margin },
        head: [['ID', 'Document', 'Unit / Lesson', 'Page', 'Construct']],
        body: params.evidence.slice(0, 16).map((e) => [
          e.id,
          e.documentTitle.slice(0, 38),
          `${e.unitLabel} · ${e.lessonLabel}`,
          e.pageNumber ? `p. ${e.pageNumber}` : 'Unverified',
          e.constructId,
        ]),
        styles: { font: 'helvetica', fontSize: 7.5, textColor: [32, 44, 53], cellPadding: 4 },
        headStyles: { fillColor: [32, 44, 53], textColor: [255, 255, 255] },
      });
    } else if (sec.evidenceRefs.length > 0) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(115, 122, 120);
      doc.text(`Cited Evidence IDs: ${sec.evidenceRefs.join(', ')}`, margin, Math.min(y + 12, pageHeight - 70));
    }
  });

  // Add consistent running headers and page numbers across pages 2..N
  const totalPages = doc.getNumberOfPages();
  for (let p = 2; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(115, 122, 120);
    doc.text('RigorLens · Illustrative Curriculum Rigor Review (DEMO DATA)', margin, 36);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin - 52, pageHeight - 30);
    doc.text('DEMO DATA — NOT ACTUAL ACELERO FINDINGS', margin, pageHeight - 30);
  }

  doc.save('rigorlens-illustrative-final-report.pdf');
}
