import type {
  CodingRecord,
  Construct,
  Domain,
  Evidence,
  RigorDimensionId,
  RigorRating,
  SourceDocument,
  ValidationRecord,
} from '../data/types';
import { calculateAgreementMetrics } from '../lib/agreement';

export function computeOverallConstructRating(
  constructRecords: CodingRecord[]
): { rating: RigorRating; ruleExplanation: string } {
  if (constructRecords.length === 0) {
    return { rating: 'insufficient_evidence', ruleExplanation: 'No dimension ratings recorded.' };
  }

  const counts: Record<RigorRating, number> = {
    more_rigorous: 0,
    less_rigorous: 0,
    no_change: 0,
    new: 0,
    removed: 0,
    insufficient_evidence: 0,
  };

  for (const rec of constructRecords) {
    counts[rec.rating] = (counts[rec.rating] ?? 0) + 1;
  }

  if (counts.insufficient_evidence >= 2) {
    return {
      rating: 'insufficient_evidence',
      ruleExplanation: `Missing-evidence hold: ${counts.insufficient_evidence} of ${constructRecords.length} dimensions lack sufficient source evidence.`,
    };
  }
  if (counts.new >= 3) {
    return {
      rating: 'new',
      ruleExplanation: `Addition rule: ${counts.new} of ${constructRecords.length} dimensions show newly introduced content without baseline counterpart.`,
    };
  }
  if (counts.removed >= 3) {
    return {
      rating: 'removed',
      ruleExplanation: `Removal rule: ${counts.removed} of ${constructRecords.length} dimensions show content removed from redesigned scope.`,
    };
  }
  if (counts.more_rigorous >= 3 && counts.less_rigorous === 0) {
    return {
      rating: 'more_rigorous',
      ruleExplanation: `Majority-gain rule: ${counts.more_rigorous} dimensions rated More rigorous with 0 Lower-rigor dimensions.`,
    };
  }
  if (counts.less_rigorous >= 2 && counts.more_rigorous === 0) {
    return {
      rating: 'less_rigorous',
      ruleExplanation: `Critical-instruction rule: ${counts.less_rigorous} core dimensions rated Less rigorous with 0 gains.`,
    };
  }
  if (counts.more_rigorous > counts.less_rigorous && counts.more_rigorous >= 3) {
    return {
      rating: 'more_rigorous',
      ruleExplanation: `Net-gain conflict rule: ${counts.more_rigorous} MR outweighs ${counts.less_rigorous} LR.`,
    };
  }
  if (counts.less_rigorous > counts.more_rigorous && counts.less_rigorous >= 2) {
    return {
      rating: 'less_rigorous',
      ruleExplanation: `Net-reduction conflict rule: ${counts.less_rigorous} LR outweighs ${counts.more_rigorous} MR.`,
    };
  }

  return {
    rating: 'no_change',
    ruleExplanation: `Parity threshold: ${counts.no_change} No-change dimensions (MR=${counts.more_rigorous}, LR=${counts.less_rigorous}) do not cross shift threshold.`,
  };
}

export interface ConstructMatrixRow {
  construct: Construct;
  domain: Domain;
  dimensions: Record<RigorDimensionId, CodingRecord>;
  overallRating: RigorRating;
  conflictRuleExplanation: string;
  evidenceIds: string[];
  hasValidEvidence: boolean;
  reviewStatus: 'Approved' | 'Pending review' | 'Needs evidence' | 'Disputed' | 'Mixed';
}

export function buildMatrixRows(
  constructs: Construct[],
  domains: Domain[],
  codingRecords: CodingRecord[],
  evidence: Evidence[]
): ConstructMatrixRow[] {
  const domainMap = new Map(domains.map((d) => [d.id, d]));
  const evMap = new Map(evidence.map((e) => [e.id, e]));

  return constructs.map((construct) => {
    const records = codingRecords.filter((c) => c.constructId === construct.id);
    const dimMap = {} as Record<RigorDimensionId, CodingRecord>;
    const allEvIds = new Set<string>();
    const statuses = new Set<string>();

    for (const r of records) {
      dimMap[r.dimension] = r;
      r.evidenceIds.forEach((id) => allEvIds.add(id));
      statuses.add(r.reviewStatus);
    }

    const { rating, ruleExplanation } = computeOverallConstructRating(records);
    const evList = Array.from(allEvIds);
    const hasValidEvidence =
      evList.length > 0 &&
      evList.every((id) => {
        const ev = evMap.get(id);
        return ev && ev.isValidLink && ev.pageNumber !== null;
      });

    let reviewStatus: ConstructMatrixRow['reviewStatus'] = 'Mixed';
    if (statuses.has('Disputed')) reviewStatus = 'Disputed';
    else if (statuses.has('Needs evidence')) reviewStatus = 'Needs evidence';
    else if (statuses.size === 1) {
      const only = Array.from(statuses)[0] as ConstructMatrixRow['reviewStatus'];
      reviewStatus = only;
    } else if (statuses.has('Pending review')) {
      reviewStatus = 'Pending review';
    }

    return {
      construct,
      domain: domainMap.get(construct.domainId) ?? domains[0],
      dimensions: dimMap,
      overallRating: rating,
      conflictRuleExplanation: ruleExplanation,
      evidenceIds: evList,
      hasValidEvidence,
      reviewStatus,
    };
  });
}

export function computeRigorDistribution(rows: ConstructMatrixRow[]) {
  const counts: Record<RigorRating, number> = {
    more_rigorous: 0,
    less_rigorous: 0,
    no_change: 0,
    new: 0,
    removed: 0,
    insufficient_evidence: 0,
  };
  for (const row of rows) {
    counts[row.overallRating] = (counts[row.overallRating] ?? 0) + 1;
  }
  return [
    { key: 'more_rigorous' as RigorRating, label: 'More rigorous', short: 'MR', count: counts.more_rigorous },
    { key: 'less_rigorous' as RigorRating, label: 'Less rigorous', short: 'LR', count: counts.less_rigorous },
    { key: 'no_change' as RigorRating, label: 'No change', short: 'NC', count: counts.no_change },
    { key: 'new' as RigorRating, label: 'New', short: 'NEW', count: counts.new },
    { key: 'removed' as RigorRating, label: 'Removed', short: 'REM', count: counts.removed },
    { key: 'insufficient_evidence' as RigorRating, label: 'Insufficient evidence', short: 'IE', count: counts.insufficient_evidence },
  ];
}

export function computeEvidenceIntegrity(codingRecords: CodingRecord[], evidence: Evidence[]) {
  const evMap = new Map(evidence.map((e) => [e.id, e]));
  const totalRatings = codingRecords.length;
  let citedValid = 0;
  let missingOrInvalid = 0;

  for (const rec of codingRecords) {
    const validRefs = rec.evidenceIds.filter((id) => {
      const ev = evMap.get(id);
      return ev && ev.isValidLink && ev.pageNumber !== null && ev.documentTitle.trim().length > 0;
    });
    if (validRefs.length > 0) citedValid += 1;
    else missingOrInvalid += 1;
  }

  const coveragePct = totalRatings > 0 ? Math.round((citedValid / totalRatings) * 1000) / 10 : 0;
  return { totalRatings, citedValid, missingOrInvalid, coveragePct };
}

export function computeProjectMetrics(params: {
  documents: SourceDocument[];
  codingRecords: CodingRecord[];
  evidence: Evidence[];
  validationRecords: ValidationRecord[];
  constructs: Construct[];
  unitMatchesCount: number;
  frameworkStatus: string;
}) {
  const { documents, codingRecords, evidence, validationRecords, constructs, unitMatchesCount, frameworkStatus } = params;
  const activeDocs = documents.filter((d) => d.inventoryStatus !== 'Missing placeholder');
  const reviewedDocs = activeDocs.filter((d) => d.inventoryStatus === 'Reviewed').length;
  const corpusCoveragePct = activeDocs.length > 0 ? Math.round((reviewedDocs / activeDocs.length) * 100) : 0;

  const approvedOrReviewedCoding = codingRecords.filter((c) => c.reviewStatus === 'Approved').length;
  const codingProgressPct =
    codingRecords.length > 0 ? Math.round((approvedOrReviewedCoding / codingRecords.length) * 100) : 0;

  const agreement = calculateAgreementMetrics(validationRecords);
  const evidenceIntegrity = computeEvidenceIntegrity(codingRecords, evidence);

  return {
    sourceMaterialsCount: activeDocs.length,
    reviewedDocsCount: reviewedDocs,
    corpusCoveragePct,
    matchedUnitsCount: unitMatchesCount,
    constructsEvaluatedCount: constructs.length,
    codingProgressPct,
    approvedCodingCount: approvedOrReviewedCoding,
    totalCodingCount: codingRecords.length,
    ratingsWithEvidenceCount: evidenceIntegrity.citedValid,
    evidenceCoveragePct: evidenceIntegrity.coveragePct,
    validationCoveragePct:
      validationRecords.length > 0
        ? Math.round((agreement.totalHandCodedCount / validationRecords.length) * 100)
        : 0,
    validationAgreementPct: agreement.overallAgreementPct,
    frameworkStatus,
  };
}
