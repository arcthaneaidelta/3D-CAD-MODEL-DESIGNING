export type RigorDimensionId =
  | 'coverage'
  | 'cognitive_demand'
  | 'explicitness'
  | 'developmental_progression'
  | 'standards_alignment';

export type RigorRating =
  | 'more_rigorous'
  | 'less_rigorous'
  | 'no_change'
  | 'new'
  | 'removed'
  | 'insufficient_evidence';

export type StageStatus = 'Complete' | 'Approved (demo state)' | 'In review' | 'In progress' | 'Draft';

export interface ResearchStage {
  id: string;
  label: string;
  status: StageStatus;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  demoNotice: string;
  frameworkStatus: 'Draft' | 'Submitted for approval' | 'Approved (demo state)';
  frameworkVersion: string;
  stages: ResearchStage[];
}

export interface Curriculum {
  id: 'orig_rts' | 'rrts' | 'supporting';
  name: string;
  shortName: string;
  programYear: string;
  description: string;
}

export interface SimulatedPage {
  pageNumber: number;
  sectionTitle: string;
  heading: string;
  paragraphs: string[];
  highlightablePassages: {
    id: string;
    text: string;
    constructId?: string;
    citationAnchor: string;
  }[];
}

export interface SourceDocument {
  id: string;
  curriculumId: 'orig_rts' | 'rrts' | 'supporting';
  collectionGroup: string;
  title: string;
  version: string;
  year: string;
  ageGroup: 'Age 3' | 'Age 4 / 4K' | 'Mixed-Age' | 'Preschool (All)' | 'Reference';
  category: string;
  unitId?: string;
  unitIdentifier: string;
  pageCount: number;
  inventoryStatus: 'Reviewed' | 'Cataloged' | 'Needs attention' | 'Missing placeholder';
  lastReviewedDate: string;
  previewSummary: string;
  isLocalUpload?: boolean;
  localFileSizeKb?: number;
  pages: SimulatedPage[];
}

export interface CurriculumUnit {
  id: string;
  curriculumId: 'orig_rts' | 'rrts';
  code: string;
  title: string;
  ageBand: 'Age 3' | 'Age 4 / 4K' | 'Mixed-Age' | 'Preschool (All)';
  domainFocus: string[];
  lessonCount: number;
  summary: string;
  lessons: {
    id: string;
    code: string;
    title: string;
    pageRange: string;
    sampleExcerpts: {
      id: string;
      text: string;
      pageNumber: number;
      constructId: string;
      activityType: string;
      evidenceId: string;
    }[];
  }[];
}

export interface Domain {
  id: string;
  name: string;
  shortName: string;
  description: string;
  illustrativeNote: string;
}

export interface Construct {
  id: string;
  domainId: string;
  name: string;
  definition: string;
  targetAgeNote: string;
  overallRationale: string;
  conflictRuleApplied: string;
}

export interface FrameworkDimension {
  id: RigorDimensionId;
  number: number;
  name: string;
  shortName: string;
  definition: string;
  indicators: string[];
  evidenceRequirement: string;
  reviewerNotes: string;
}

export interface FrameworkApprovalEvent {
  id: string;
  version: string;
  timestamp: string;
  action: 'Draft saved' | 'Submitted for approval' | 'Approved (demo state)';
  reviewerRole: string;
  note: string;
}

export type MatchRelationType =
  | 'direct'
  | 'partial'
  | 'distributed'
  | 'no_counterpart'
  | 'requires_review';

export interface UnitMatch {
  id: string;
  originalUnitId: string | null;
  redesignedUnitId: string | null;
  originalDocRef: string;
  redesignedDocRef: string;
  relationType: MatchRelationType;
  rationale: string;
  reviewer: string;
  confidence: 'High' | 'Moderate' | 'Low';
  status: 'Verified' | 'Needs expert review' | 'Unmatched';
  updatedAt: string;
}

export interface Evidence {
  id: string;
  curriculumId: 'orig_rts' | 'rrts';
  curriculumName: string;
  versionYear: string;
  documentId: string;
  documentTitle: string;
  unitLabel: string;
  lessonLabel: string;
  pageNumber: number | null;
  constructId: string;
  dimension: RigorDimensionId;
  associatedRating: RigorRating;
  excerpt: string;
  reviewerNotes: string;
  flaggedForCorrection: boolean;
  flagReason?: string;
  isValidLink: boolean;
}

export interface CodingRevision {
  id: string;
  timestamp: string;
  actor: string;
  previousRating: RigorRating;
  newRating: RigorRating;
  note: string;
}

export interface CodingRecord {
  id: string;
  curriculumId: 'orig_rts' | 'rrts';
  unitId: string;
  lessonId: string;
  domainId: string;
  constructId: string;
  dimension: RigorDimensionId;
  rating: RigorRating;
  aiSuggestedRating: RigorRating;
  aiReasoning: string;
  aiConfidence: 'High' | 'Moderate' | 'Low';
  humanReviewedRating: RigorRating | null;
  reviewStatus: 'Approved' | 'Pending review' | 'Needs evidence' | 'Disputed' | 'Rejected';
  evidenceIds: string[];
  reviewerNotes: string;
  flaggedForDisagreement: boolean;
  revisions: CodingRevision[];
}

export interface ValidationRecord {
  id: string;
  subject: 'literacy' | 'mathematics' | 'other';
  curriculumId: 'orig_rts' | 'rrts';
  unitId: string;
  unitLabel: string;
  constructId: string;
  dimension: RigorDimensionId;
  sourceExcerpt: string;
  sourceCitation: string;
  aiRating: RigorRating;
  aiRationale: string;
  humanRating: RigorRating | null;
  humanNotes: string;
  submittedAt: string | null;
  disagreementType: 'None' | 'Severity shift' | 'Direction reversal' | 'Evidence sufficiency' | null;
  resolutionStatus: 'Exact match' | 'Unresolved' | 'Accepted human' | 'Retained AI' | 'Adjudicated new' | 'Pending blind coding';
  finalAdjudicatedRating: RigorRating | null;
  methodologicalNote: string;
  evidenceIds: string[];
}

export interface ContentChange {
  id: string;
  changeType: 'added' | 'removed' | 'modified';
  domainId: string;
  unitLabel: string;
  constructOrLabel: string;
  originalRef: string;
  redesignedRef: string;
  originalExcerpt: string;
  redesignedExcerpt: string;
  reason: string;
  evidenceIds: string[];
  reviewStatus: 'Reviewed' | 'Pending review' | 'Flagged';
}

export type DifferentiationObservation =
  | 'Differentiation retained'
  | 'Differentiation expanded'
  | 'Differentiation reduced'
  | 'Shared expectations with differentiated scaffolding'
  | 'No identifiable differentiation'
  | 'Insufficient evidence';

export interface DifferentiationDimensionScore {
  dimension: string;
  age3Original: string;
  age4Original: string;
  rrtsTreatment: string;
}

export interface DifferentiationRecord {
  id: string;
  constructId: string;
  constructName: string;
  domainId: string;
  observation: DifferentiationObservation;
  age3Summary: {
    expectations: string;
    cognitiveDemand: string;
    instructionalSupport: string;
    activityComplexity: string;
    independence: string;
    progression: string;
  };
  age4Summary: {
    expectations: string;
    cognitiveDemand: string;
    instructionalSupport: string;
    activityComplexity: string;
    independence: string;
    progression: string;
  };
  rrtsSummary: {
    sharedExpectations: string;
    differentiationStrategies: string;
    scaffoldingGuidance: string;
    cognitiveDemand: string;
    activityComplexity: string;
    progression: string;
  };
  eightDimensions: DifferentiationDimensionScore[];
  progressionSteps: { step: string; stage: 'Entry (Age 3)' | 'Guided (Bridge)' | 'Independent (Age 4)'; detail: string }[];
  originalRef: string;
  rrtsRef: string;
  teacherGuidance: string;
  reviewerInterpretation: string;
  evidenceIds: string[];
}

export interface Finding {
  id: string;
  category: 'increased' | 'decreased' | 'unchanged' | 'new' | 'removed' | 'insufficient_evidence';
  domainId: string;
  title: string;
  summary: string;
  supportingEvidenceIds: string[];
  contradictoryNote: string;
  developmentalImplications: string;
  limitations: string;
  linkedConstructIds: string[];
  publicationStatus: 'Draft' | 'Reviewed' | 'Approved';
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  type:
    | 'Framework created'
    | 'Framework revised'
    | 'Framework approved'
    | 'Source document added'
    | 'Document status updated'
    | 'Curriculum match established'
    | 'AI coding executed'
    | 'Human review completed'
    | 'Rating revised'
    | 'Validation submitted'
    | 'Disagreement resolved'
    | 'Citation attached'
    | 'Citation flagged'
    | 'Finding updated'
    | 'Report edited'
    | 'Report exported'
    | 'Compliance updated'
    | 'Demo reset';
  actor: string;
  target: string;
  summary: string;
  details: string;
}

export interface ReportSection {
  id: string;
  number: string;
  title: string;
  content: string;
  includedChart: 'none' | 'rigor_distribution' | 'domain_comparison' | 'validation_agreement' | 'differentiation_summary';
  evidenceRefs: string[];
  lastEdited: string;
}

export interface ReportCoverMeta {
  title: string;
  subtitle: string;
  footer: string;
  version: string;
  publicationDate: string;
  reviewer: string;
  confidentiality: string;
}

export interface PromptTemplate {
  id: string;
  category:
    | 'Construct identification'
    | 'Evidence extraction'
    | 'Original curriculum coding'
    | 'Redesigned curriculum coding'
    | 'Matched-content comparison'
    | 'Age differentiation analysis'
    | 'Rating justification'
    | 'Validation comparison';
  title: string;
  currentVersion: string;
  previousVersion: string;
  previousText: string;
  currentText: string;
  purpose: string;
}

export interface ComplianceCheckItem {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  required: boolean;
}

export interface ReadinessItem {
  id: string;
  label: string;
  autoComputed?: boolean;
  manualOverride?: boolean;
}

export interface AIModelConfig {
  provider: string;
  modelIdentifier: string;
  accountType: string;
  dataUseTermsStatus: string;
  analysisDate: string;
  promptVersion: string;
  frameworkVersion: string;
  isIllustrativeDemo: boolean;
}
