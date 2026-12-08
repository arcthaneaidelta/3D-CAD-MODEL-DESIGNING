import type { CodingRecord, Construct, Domain, Evidence } from '../data/types';

export interface MatrixExportRow {
  domain: string;
  construct: string;
  dimension: string;
  rating: string;
  originalEvidenceRef: string;
  redesignedEvidenceRef: string;
  rationale: string;
  reviewStatus: string;
}

export function buildMatrixExportRows(
  codingRecords: CodingRecord[],
  constructs: Construct[],
  domains: Domain[],
  evidence: Evidence[]
): MatrixExportRow[] {
  const domMap = new Map(domains.map((d) => [d.id, d.name]));
  const conMap = new Map(constructs.map((c) => [c.id, c.name]));
  const evMap = new Map(evidence.map((e) => [e.id, e]));

  const dimLabels: Record<string, string> = {
    coverage: 'Coverage and dosage',
    cognitive_demand: 'Cognitive demand',
    explicitness: 'Explicitness',
    developmental_progression: 'Developmental progression',
    standards_alignment: 'Standards alignment',
  };

  const ratingLabels: Record<string, string> = {
    more_rigorous: 'More rigorous (MR)',
    less_rigorous: 'Less rigorous (LR)',
    no_change: 'No change (NC)',
    new: 'New (NEW)',
    removed: 'Removed (REM)',
    insufficient_evidence: 'Insufficient evidence (IE)',
  };

  return codingRecords.map((rec) => {
    const linkedEv = rec.evidenceIds.map((id) => evMap.get(id)).filter(Boolean) as Evidence[];
    const origRefs = linkedEv
      .filter((e) => e.curriculumId === 'orig_rts')
      .map((e) => `${e.unitLabel} ${e.lessonLabel}, p. ${e.pageNumber ?? 'unverified'}`)
      .join('; ');
    const rrtsRefs = linkedEv
      .filter((e) => e.curriculumId === 'rrts')
      .map((e) => `${e.unitLabel} ${e.lessonLabel}, p. ${e.pageNumber ?? 'unverified'}`)
      .join('; ');

    return {
      domain: domMap.get(rec.domainId) ?? rec.domainId,
      construct: conMap.get(rec.constructId) ?? rec.constructId,
      dimension: dimLabels[rec.dimension] ?? rec.dimension,
      rating: ratingLabels[rec.rating] ?? rec.rating,
      originalEvidenceRef: origRefs || 'No original reference linked',
      redesignedEvidenceRef: rrtsRefs || 'No redesigned reference linked',
      rationale: rec.aiReasoning,
      reviewStatus: rec.reviewStatus,
    };
  });
}

function csvEscape(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export function downloadMatrixCsv(rows: MatrixExportRow[]) {
  const notice = '"DEMO DATA — NOT ACTUAL ACELERO FINDINGS"';
  const headers = [
    'Domain',
    'Construct',
    'Dimension',
    'Rating',
    'Original Evidence Reference',
    'Redesigned Evidence Reference',
    'Rationale',
    'Review Status',
  ];

  const lines = [
    notice,
    headers.map(csvEscape).join(','),
    ...rows.map((r) =>
      [
        r.domain,
        r.construct,
        r.dimension,
        r.rating,
        r.originalEvidenceRef,
        r.redesignedEvidenceRef,
        r.rationale,
        r.reviewStatus,
      ]
        .map(csvEscape)
        .join(',')
    ),
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, 'rigorlens-illustrative-matrix.csv');
}

export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
