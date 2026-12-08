import type { RigorDimensionId, ValidationRecord } from '../data/types';

export interface AgreementSummary {
  totalAiSampleCount: number;
  totalHandCodedCount: number;
  exactMatches: number;
  disagreements: number;
  unresolvedDisagreements: number;
  overallAgreementPct: number;
  byDimension: { dimension: RigorDimensionId; total: number; matches: number; pct: number }[];
  byCurriculum: { curriculum: string; curriculumId: string; total: number; matches: number; pct: number }[];
  bySubject: { subject: 'literacy' | 'mathematics'; label: string; total: number; matches: number; pct: number }[];
  disagreementDistribution: { type: string; count: number }[];
  checklist: {
    origUnitCount: number;
    rrtsUnitCount: number;
    hasLiteracy: boolean;
    hasMathematics: boolean;
    meetsMinimumPlan: boolean;
  };
}

export function calculateAgreementMetrics(records: ValidationRecord[]): AgreementSummary {
  const paired = records.filter((r) => r.humanRating !== null);
  const exactMatches = paired.filter((r) => r.humanRating === r.aiRating).length;
  const disagreements = paired.length - exactMatches;
  const unresolvedDisagreements = paired.filter(
    (r) => r.humanRating !== r.aiRating && r.resolutionStatus === 'Unresolved'
  ).length;

  const overallAgreementPct =
    paired.length > 0 ? Math.round((exactMatches / paired.length) * 1000) / 10 : 0;

  const dimensions: RigorDimensionId[] = [
    'coverage',
    'cognitive_demand',
    'explicitness',
    'developmental_progression',
    'standards_alignment',
  ];

  const byDimension = dimensions
    .map((dim) => {
      const sub = paired.filter((r) => r.dimension === dim);
      const m = sub.filter((r) => r.humanRating === r.aiRating).length;
      return {
        dimension: dim,
        total: sub.length,
        matches: m,
        pct: sub.length > 0 ? Math.round((m / sub.length) * 1000) / 10 : 0,
      };
    })
    .filter((d) => d.total > 0);

  const byCurriculum = [
    { id: 'orig_rts', label: 'Original Ready to Shine' },
    { id: 'rrts', label: 'Reimagined Ready to Shine' },
  ].map((c) => {
    const sub = paired.filter((r) => r.curriculumId === c.id);
    const m = sub.filter((r) => r.humanRating === r.aiRating).length;
    return {
      curriculum: c.label,
      curriculumId: c.id,
      total: sub.length,
      matches: m,
      pct: sub.length > 0 ? Math.round((m / sub.length) * 1000) / 10 : 0,
    };
  });

  const bySubject: AgreementSummary['bySubject'] = (
    [
      { subject: 'literacy', label: 'Literacy' },
      { subject: 'mathematics', label: 'Mathematics' },
    ] as const
  ).map((s) => {
    const sub = paired.filter((r) => r.subject === s.subject);
    const m = sub.filter((r) => r.humanRating === r.aiRating).length;
    return {
      subject: s.subject,
      label: s.label,
      total: sub.length,
      matches: m,
      pct: sub.length > 0 ? Math.round((m / sub.length) * 1000) / 10 : 0,
    };
  });

  const distMap: Record<string, number> = {
    'Severity shift': 0,
    'Direction reversal': 0,
    'Evidence sufficiency': 0,
  };
  paired
    .filter((r) => r.humanRating !== r.aiRating)
    .forEach((r) => {
      const key = r.disagreementType && r.disagreementType !== 'None' ? r.disagreementType : 'Severity shift';
      distMap[key] = (distMap[key] ?? 0) + 1;
    });

  const disagreementDistribution = Object.entries(distMap).map(([type, count]) => ({ type, count }));

  const origUnits = new Set(paired.filter((r) => r.curriculumId === 'orig_rts').map((r) => r.unitId));
  const rrtsUnits = new Set(paired.filter((r) => r.curriculumId === 'rrts').map((r) => r.unitId));
  const hasLiteracy = paired.some((r) => r.subject === 'literacy');
  const hasMathematics = paired.some((r) => r.subject === 'mathematics');

  return {
    totalAiSampleCount: records.length,
    totalHandCodedCount: paired.length,
    exactMatches,
    disagreements,
    unresolvedDisagreements,
    overallAgreementPct,
    byDimension,
    byCurriculum,
    bySubject,
    disagreementDistribution,
    checklist: {
      origUnitCount: origUnits.size,
      rrtsUnitCount: rrtsUnits.size,
      hasLiteracy,
      hasMathematics,
      meetsMinimumPlan: origUnits.size >= 2 && rrtsUnits.size >= 2 && hasLiteracy && hasMathematics,
    },
  };
}
