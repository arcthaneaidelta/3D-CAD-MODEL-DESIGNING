import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  SEED_AI_CONFIG,
  SEED_AUDIT_EVENTS,
  SEED_CODING_RECORDS,
  SEED_COMPLIANCE_CHECKS,
  SEED_CONSTRUCTS,
  SEED_CONTENT_CHANGES,
  SEED_CURRICULA,
  SEED_DIFFERENTIATION_RECORDS,
  SEED_DOCUMENTS,
  SEED_DOMAINS,
  SEED_EVIDENCE,
  SEED_FINDINGS,
  SEED_FRAMEWORK_DIMENSIONS,
  SEED_FRAMEWORK_HISTORY,
  SEED_PROJECT,
  SEED_PROMPTS,
  SEED_READINESS_ITEMS,
  SEED_REPORT_COVER,
  SEED_REPORT_SECTIONS,
  SEED_UNIT_MATCHES,
  SEED_UNITS,
  SEED_VALIDATION_RECORDS,
} from '../data/seed';
import type {
  AIModelConfig,
  AuditEvent,
  CodingRecord,
  ComplianceCheckItem,
  Construct,
  ContentChange,
  Curriculum,
  CurriculumUnit,
  DifferentiationRecord,
  Domain,
  Evidence,
  Finding,
  FrameworkApprovalEvent,
  FrameworkDimension,
  MatchRelationType,
  Project,
  PromptTemplate,
  ReadinessItem,
  ReportCoverMeta,
  ReportSection,
  RigorDimensionId,
  RigorRating,
  SourceDocument,
  StageStatus,
  UnitMatch,
  ValidationRecord,
} from '../data/types';

function nowStamp(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

function makeAudit(
  type: AuditEvent['type'],
  actor: string,
  target: string,
  summary: string,
  details: string
): AuditEvent {
  return {
    id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: nowStamp(),
    type,
    actor,
    target,
    summary,
    details,
  };
}

export interface RigorStoreState {
  project: Project;
  curricula: Curriculum[];
  documents: SourceDocument[];
  units: CurriculumUnit[];
  domains: Domain[];
  constructs: Construct[];
  dimensions: FrameworkDimension[];
  frameworkHistory: FrameworkApprovalEvent[];
  unitMatches: UnitMatch[];
  evidence: Evidence[];
  codingRecords: CodingRecord[];
  validationRecords: ValidationRecord[];
  contentChanges: ContentChange[];
  differentiationRecords: DifferentiationRecord[];
  findings: Finding[];
  auditEvents: AuditEvent[];
  reportCover: ReportCoverMeta;
  reportSections: ReportSection[];
  prompts: PromptTemplate[];
  aiConfig: AIModelConfig;
  complianceChecks: ComplianceCheckItem[];
  readinessItems: ReadinessItem[];
  introDismissed: boolean;
  introModalOpen: boolean;

  // Global / UI Actions
  setIntroDismissed: (dismissed: boolean) => void;
  setIntroModalOpen: (open: boolean) => void;
  resetDemo: () => void;

  // Overview / Project stages
  updateStageStatus: (stageId: string, status: StageStatus) => void;

  // Framework Builder
  updateDimension: (id: RigorDimensionId, patch: Partial<FrameworkDimension>) => void;
  addDimensionIndicator: (id: RigorDimensionId, indicator: string) => void;
  removeDimensionIndicator: (id: RigorDimensionId, index: number) => void;
  advanceFrameworkWorkflow: (action: 'Draft saved' | 'Submitted for approval' | 'Approved (demo state)', note: string) => void;

  // Curriculum Library
  updateDocumentStatus: (docId: string, status: SourceDocument['inventoryStatus']) => void;
  addLocalDocument: (doc: SourceDocument) => void;
  deleteLocalDocument: (docId: string) => void;

  // Curriculum Mapping
  addUnitMatch: (match: Omit<UnitMatch, 'id' | 'updatedAt'>) => void;
  updateUnitMatchStatus: (matchId: string, status: UnitMatch['status'], relationType?: MatchRelationType) => void;

  // Coding Studio & Rigor Matrix
  updateCodingRating: (
    recordId: string,
    newRating: RigorRating,
    reviewStatus: CodingRecord['reviewStatus'],
    note?: string,
    actor?: string
  ) => void;
  flagCodingDisagreement: (recordId: string, flagged: boolean, note?: string) => void;
  requestAdditionalEvidence: (recordId: string, note: string) => void;
  removeConstruct: (constructId: string) => void;
  runSimulatedAiAnalysis: (constructId: string, dimension: RigorDimensionId) => void;

  // Content Changes
  updateContentChangeStatus: (changeId: string, status: ContentChange['reviewStatus']) => void;

  // Validation Studio
  submitBlindHumanCoding: (validationId: string, humanRating: RigorRating, humanNotes: string) => void;
  resolveValidationDisagreement: (
    validationId: string,
    action: 'Accepted human' | 'Retained AI' | 'Adjudicated new' | 'Unresolved',
    finalRating: RigorRating | null,
    methodologicalNote: string
  ) => void;

  // Evidence Library
  addEvidenceAnnotation: (evidenceId: string, note: string) => void;
  flagEvidenceForCorrection: (evidenceId: string, reason: string) => void;

  // Findings & Insights
  updateFinding: (findingId: string, patch: Partial<Finding>) => void;

  // Methodology & Compliance
  updatePromptDraft: (promptId: string, newText: string) => void;
  toggleComplianceCheck: (checkId: string) => void;

  // Report Studio & Readiness
  updateReportSection: (sectionId: string, patch: Partial<ReportSection>) => void;
  updateReportCover: (patch: Partial<ReportCoverMeta>) => void;
  markDeliverableAction: (readinessId: 'rd-report' | 'rd-matrix', value: boolean) => void;
  logExportEvent: (target: string, summary: string) => void;
}

function getInitialData() {
  return {
    project: structuredClone(SEED_PROJECT),
    curricula: structuredClone(SEED_CURRICULA),
    documents: structuredClone(SEED_DOCUMENTS),
    units: structuredClone(SEED_UNITS),
    domains: structuredClone(SEED_DOMAINS),
    constructs: structuredClone(SEED_CONSTRUCTS),
    dimensions: structuredClone(SEED_FRAMEWORK_DIMENSIONS),
    frameworkHistory: structuredClone(SEED_FRAMEWORK_HISTORY),
    unitMatches: structuredClone(SEED_UNIT_MATCHES),
    evidence: structuredClone(SEED_EVIDENCE),
    codingRecords: structuredClone(SEED_CODING_RECORDS),
    validationRecords: structuredClone(SEED_VALIDATION_RECORDS),
    contentChanges: structuredClone(SEED_CONTENT_CHANGES),
    differentiationRecords: structuredClone(SEED_DIFFERENTIATION_RECORDS),
    findings: structuredClone(SEED_FINDINGS),
    auditEvents: structuredClone(SEED_AUDIT_EVENTS),
    reportCover: structuredClone(SEED_REPORT_COVER),
    reportSections: structuredClone(SEED_REPORT_SECTIONS),
    prompts: structuredClone(SEED_PROMPTS),
    aiConfig: structuredClone(SEED_AI_CONFIG),
    complianceChecks: structuredClone(SEED_COMPLIANCE_CHECKS),
    readinessItems: structuredClone(SEED_READINESS_ITEMS),
    introDismissed: false,
    introModalOpen: false,
  };
}

export const useRigorStore = create<RigorStoreState>()(
  persist(
    (set, get) => ({
      ...getInitialData(),

      setIntroDismissed: (dismissed) => set({ introDismissed: dismissed, introModalOpen: false }),
      setIntroModalOpen: (open) => set({ introModalOpen: open }),

      resetDemo: () => {
        const fresh = getInitialData();
        set({
          ...fresh,
          introDismissed: get().introDismissed,
          auditEvents: [
            makeAudit(
              'Demo reset',
              'Demo User',
              'All Workspace State',
              'Restored deterministic seed dataset to initial state.',
              'Cleared session edits and re-initialized illustrative records.'
            ),
            ...fresh.auditEvents,
          ],
        });
      },

      updateStageStatus: (stageId, status) =>
        set((state) => {
          const stages = state.project.stages.map((s) => (s.id === stageId ? { ...s, status } : s));
          const target = state.project.stages.find((s) => s.id === stageId)?.label ?? stageId;
          return {
            project: { ...state.project, stages },
            auditEvents: [
              makeAudit('Finding updated', 'Lead Reviewer (Demo)', target, `Stage status set to ${status}.`, `Updated project tracker stage "${target}".`),
              ...state.auditEvents,
            ],
          };
        }),

      updateDimension: (id, patch) =>
        set((state) => ({
          dimensions: state.dimensions.map((d) => (d.id === id ? { ...d, ...patch } : d)),
          auditEvents: [
            makeAudit('Framework revised', 'Lead Reviewer (Demo)', id, `Updated dimension definition or notes for ${id}.`, JSON.stringify(patch)),
            ...state.auditEvents,
          ],
        })),

      addDimensionIndicator: (id, indicator) =>
        set((state) => ({
          dimensions: state.dimensions.map((d) =>
            d.id === id ? { ...d, indicators: [...d.indicators, indicator] } : d
          ),
          auditEvents: [
            makeAudit('Framework revised', 'Lead Reviewer (Demo)', id, `Added indicator "${indicator}".`, `Dimension ${id} updated.`),
            ...state.auditEvents,
          ],
        })),

      removeDimensionIndicator: (id, index) =>
        set((state) => {
          const dim = state.dimensions.find((d) => d.id === id);
          const removed = dim?.indicators[index] ?? 'indicator';
          return {
            dimensions: state.dimensions.map((d) =>
              d.id === id ? { ...d, indicators: d.indicators.filter((_, idx) => idx !== index) } : d
            ),
            auditEvents: [
              makeAudit('Framework revised', 'Lead Reviewer (Demo)', id, `Removed indicator "${removed}".`, `Dimension ${id} indicator removed after confirmation.`),
              ...state.auditEvents,
            ],
          };
        }),

      advanceFrameworkWorkflow: (action, note) =>
        set((state) => {
          const nextNum = state.frameworkHistory.length + 1;
          const version = `v1.${nextNum}-demo`;
          const nextStatus: Project['frameworkStatus'] =
            action === 'Approved (demo state)'
              ? 'Approved (demo state)'
              : action === 'Submitted for approval'
              ? 'Submitted for approval'
              : 'Draft';

          const event: FrameworkApprovalEvent = {
            id: `fw-hist-${Date.now()}`,
            version,
            timestamp: nowStamp(),
            action,
            reviewerRole:
              action === 'Approved (demo state)'
                ? 'Acelero Review Liaison (Demo Placeholder)'
                : 'Lead Curriculum Reviewer (Demo)',
            note,
          };

          const stageStatus: StageStatus =
            action === 'Approved (demo state)'
              ? 'Approved (demo state)'
              : action === 'Submitted for approval'
              ? 'In review'
              : 'Draft';

          return {
            project: {
              ...state.project,
              frameworkStatus: nextStatus,
              frameworkVersion: version,
              stages: state.project.stages.map((s) =>
                s.id === 'stage-framework' ? { ...s, status: stageStatus } : s
              ),
            },
            aiConfig: { ...state.aiConfig, frameworkVersion: version },
            frameworkHistory: [event, ...state.frameworkHistory],
            auditEvents: [
              makeAudit(
                action === 'Approved (demo state)' ? 'Framework approved' : 'Framework revised',
                event.reviewerRole,
                version,
                `Framework workflow: ${action}`,
                note
              ),
              ...state.auditEvents,
            ],
          };
        }),

      updateDocumentStatus: (docId, status) =>
        set((state) => {
          const doc = state.documents.find((d) => d.id === docId);
          return {
            documents: state.documents.map((d) =>
              d.id === docId ? { ...d, inventoryStatus: status, lastReviewedDate: nowStamp().slice(0, 10) } : d
            ),
            auditEvents: [
              makeAudit(
                'Document status updated',
                'Corpus Archivist (Demo)',
                doc?.unitIdentifier ?? docId,
                `Marked document as "${status}".`,
                doc?.title ?? docId
              ),
              ...state.auditEvents,
            ],
          };
        }),

      addLocalDocument: (doc) =>
        set((state) => ({
          documents: [doc, ...state.documents],
          auditEvents: [
            makeAudit(
              'Source document added',
              'Demo User (Local File Preview)',
              doc.unitIdentifier,
              `Previewed local PDF metadata: ${doc.title}`,
              `Simulated local-only ingestion (${doc.localFileSizeKb ?? 0} KB). Nothing uploaded to any server.`
            ),
            ...state.auditEvents,
          ],
        })),

      deleteLocalDocument: (docId) =>
        set((state) => {
          const target = state.documents.find((d) => d.id === docId);
          return {
            documents: state.documents.filter((d) => d.id !== docId),
            auditEvents: [
              makeAudit(
                'Document status updated',
                'Demo User',
                target?.unitIdentifier ?? docId,
                `Removed local document entry "${target?.title ?? docId}".`,
                'Confirmed local removal from demo corpus inventory.'
              ),
              ...state.auditEvents,
            ],
          };
        }),

      addUnitMatch: (match) =>
        set((state) => {
          const created: UnitMatch = {
            ...match,
            id: `match-${Date.now()}`,
            updatedAt: nowStamp(),
          };
          return {
            unitMatches: [created, ...state.unitMatches],
            auditEvents: [
              makeAudit(
                'Curriculum match established',
                match.reviewer,
                `${match.originalDocRef} ↔ ${match.redesignedDocRef}`,
                `Created ${match.relationType} relationship (${match.confidence} confidence).`,
                match.rationale
              ),
              ...state.auditEvents,
            ],
          };
        }),

      updateUnitMatchStatus: (matchId, status, relationType) =>
        set((state) => ({
          unitMatches: state.unitMatches.map((m) =>
            m.id === matchId
              ? {
                  ...m,
                  status,
                  relationType: relationType ?? m.relationType,
                  updatedAt: nowStamp(),
                }
              : m
          ),
          auditEvents: [
            makeAudit(
              'Curriculum match established',
              'Lead Reviewer (Demo)',
              matchId,
              `Updated unit match status to ${status}.`,
              `Match ${matchId} status updated.`
            ),
            ...state.auditEvents,
          ],
        })),

      updateCodingRating: (recordId, newRating, reviewStatus, note, actor = 'Lead Reviewer (Demo)') =>
        set((state) => {
          const target = state.codingRecords.find((r) => r.id === recordId);
          if (!target) return state;
          const revision = {
            id: `rev-${Date.now()}`,
            timestamp: nowStamp(),
            actor,
            previousRating: target.rating,
            newRating,
            note: note ?? `Rating updated to ${newRating} (${reviewStatus}).`,
          };
          return {
            codingRecords: state.codingRecords.map((r) =>
              r.id === recordId
                ? {
                    ...r,
                    rating: newRating,
                    humanReviewedRating: newRating,
                    reviewStatus,
                    reviewerNotes: note ?? r.reviewerNotes,
                    flaggedForDisagreement: reviewStatus === 'Disputed',
                    revisions: [revision, ...r.revisions],
                  }
                : r
            ),
            auditEvents: [
              makeAudit(
                'Rating revised',
                actor,
                `${target.constructId} · ${target.dimension}`,
                `Updated rating from ${target.rating} to ${newRating} (${reviewStatus}).`,
                note ?? 'Updated via workspace control; Rigor Matrix synchronized.'
              ),
              ...state.auditEvents,
            ],
          };
        }),

      flagCodingDisagreement: (recordId, flagged, note) =>
        set((state) => ({
          codingRecords: state.codingRecords.map((r) =>
            r.id === recordId
              ? {
                  ...r,
                  flaggedForDisagreement: flagged,
                  reviewStatus: flagged ? 'Disputed' : 'Pending review',
                  reviewerNotes: note ?? r.reviewerNotes,
                }
              : r
          ),
          auditEvents: [
            makeAudit(
              'Rating revised',
              'Lead Reviewer (Demo)',
              recordId,
              flagged ? 'Flagged coding record for disagreement review.' : 'Cleared disagreement flag.',
              note ?? ''
            ),
            ...state.auditEvents,
          ],
        })),

      requestAdditionalEvidence: (recordId, note) =>
        set((state) => ({
          codingRecords: state.codingRecords.map((r) =>
            r.id === recordId
              ? {
                  ...r,
                  reviewStatus: 'Needs evidence',
                  rating: 'insufficient_evidence',
                  reviewerNotes: note || 'Additional source citation requested before finalizing.',
                }
              : r
          ),
          auditEvents: [
            makeAudit(
              'Citation flagged',
              'Lead Reviewer (Demo)',
              recordId,
              'Requested additional source evidence; rating held at Insufficient evidence.',
              note
            ),
            ...state.auditEvents,
          ],
        })),

      removeConstruct: (constructId) =>
        set((state) => {
          const target = state.constructs.find((c) => c.id === constructId);
          return {
            constructs: state.constructs.filter((c) => c.id !== constructId),
            codingRecords: state.codingRecords.filter((r) => r.constructId !== constructId),
            auditEvents: [
              makeAudit(
                'Framework revised',
                'Lead Reviewer (Demo)',
                target?.name ?? constructId,
                `Removed construct "${target?.name ?? constructId}" from active coding matrix.`,
                'Confirmed construct removal.'
              ),
              ...state.auditEvents,
            ],
          };
        }),

      runSimulatedAiAnalysis: (constructId, dimension) =>
        set((state) => {
          const target = state.codingRecords.find(
            (r) => r.constructId === constructId && r.dimension === dimension
          );
          if (!target) return state;
          return {
            codingRecords: state.codingRecords.map((r) =>
              r.id === target.id
                ? {
                    ...r,
                    reviewStatus: 'Pending review',
                    revisions: [
                      {
                        id: `rev-sim-${Date.now()}`,
                        timestamp: nowStamp(),
                        actor: 'AI Coding Simulation (Local Deterministic)',
                        previousRating: r.rating,
                        newRating: r.aiSuggestedRating,
                        note: 'Re-ran 7-stage deterministic analysis against approved framework.',
                      },
                      ...r.revisions,
                    ],
                  }
                : r
            ),
            auditEvents: [
              makeAudit(
                'AI coding executed',
                'AI Assistant (Simulated Demo)',
                `${constructId} · ${dimension}`,
                `Completed 7-stage simulated coding check; suggested ${target.aiSuggestedRating}.`,
                target.aiReasoning
              ),
              ...state.auditEvents,
            ],
          };
        }),

      updateContentChangeStatus: (changeId, status) =>
        set((state) => ({
          contentChanges: state.contentChanges.map((c) =>
            c.id === changeId ? { ...c, reviewStatus: status } : c
          ),
          auditEvents: [
            makeAudit('Human review completed', 'Lead Reviewer (Demo)', changeId, `Marked content change as ${status}.`, ''),
            ...state.auditEvents,
          ],
        })),

      submitBlindHumanCoding: (validationId, humanRating, humanNotes) =>
        set((state) => {
          const rec = state.validationRecords.find((v) => v.id === validationId);
          if (!rec) return state;
          const exactMatch = rec.aiRating === humanRating;
          let disagreementType: ValidationRecord['disagreementType'] = 'None';
          if (!exactMatch) {
            if (
              (rec.aiRating === 'more_rigorous' && humanRating === 'less_rigorous') ||
              (rec.aiRating === 'less_rigorous' && humanRating === 'more_rigorous')
            ) {
              disagreementType = 'Direction reversal';
            } else if (humanRating === 'insufficient_evidence' || rec.aiRating === 'insufficient_evidence') {
              disagreementType = 'Evidence sufficiency';
            } else {
              disagreementType = 'Severity shift';
            }
          }
          return {
            validationRecords: state.validationRecords.map((v) =>
              v.id === validationId
                ? {
                    ...v,
                    humanRating,
                    humanNotes,
                    submittedAt: nowStamp(),
                    disagreementType,
                    resolutionStatus: exactMatch ? 'Exact match' : 'Unresolved',
                    finalAdjudicatedRating: exactMatch ? humanRating : null,
                  }
                : v
            ),
            auditEvents: [
              makeAudit(
                'Validation submitted',
                'Independent Validator (Demo)',
                rec.unitLabel,
                `Submitted blind coding (${humanRating}); Stage B revealed AI (${rec.aiRating}).`,
                exactMatch ? 'Exact match achieved.' : `Disagreement classified as ${disagreementType}.`
              ),
              ...state.auditEvents,
            ],
          };
        }),

      resolveValidationDisagreement: (validationId, action, finalRating, methodologicalNote) =>
        set((state) => {
          const rec = state.validationRecords.find((v) => v.id === validationId);
          if (!rec) return state;
          const resolvedRating =
            action === 'Accepted human'
              ? rec.humanRating
              : action === 'Retained AI'
              ? rec.aiRating
              : action === 'Adjudicated new'
              ? finalRating
              : null;

          return {
            validationRecords: state.validationRecords.map((v) =>
              v.id === validationId
                ? {
                    ...v,
                    resolutionStatus: action,
                    finalAdjudicatedRating: resolvedRating,
                    methodologicalNote: methodologicalNote || v.methodologicalNote,
                  }
                : v
            ),
            auditEvents: [
              makeAudit(
                'Disagreement resolved',
                'Adjudication Panel (Demo)',
                `${rec.unitLabel} · ${rec.dimension}`,
                `Resolution: ${action}${resolvedRating ? ` (${resolvedRating})` : ''}.`,
                methodologicalNote
              ),
              ...state.auditEvents,
            ],
          };
        }),

      addEvidenceAnnotation: (evidenceId, note) =>
        set((state) => ({
          evidence: state.evidence.map((e) =>
            e.id === evidenceId ? { ...e, reviewerNotes: note } : e
          ),
          auditEvents: [
            makeAudit('Citation attached', 'Lead Reviewer (Demo)', evidenceId, 'Updated reviewer annotation on evidence record.', note),
            ...state.auditEvents,
          ],
        })),

      flagEvidenceForCorrection: (evidenceId, reason) =>
        set((state) => ({
          evidence: state.evidence.map((e) =>
            e.id === evidenceId
              ? { ...e, flaggedForCorrection: true, flagReason: reason }
              : e
          ),
          auditEvents: [
            makeAudit('Citation flagged', 'Lead Reviewer (Demo)', evidenceId, 'Flagged evidence citation for source verification.', reason),
            ...state.auditEvents,
          ],
        })),

      updateFinding: (findingId, patch) =>
        set((state) => ({
          findings: state.findings.map((f) => (f.id === findingId ? { ...f, ...patch } : f)),
          auditEvents: [
            makeAudit('Finding updated', 'Lead Reviewer (Demo)', findingId, 'Updated synthesized finding or publication status.', JSON.stringify(patch)),
            ...state.auditEvents,
          ],
        })),

      updatePromptDraft: (promptId, newText) =>
        set((state) => ({
          prompts: state.prompts.map((p) => (p.id === promptId ? { ...p, currentText: newText } : p)),
          auditEvents: [
            makeAudit('Framework revised', 'Methodologist (Demo)', promptId, 'Updated local prompt draft text.', ''),
            ...state.auditEvents,
          ],
        })),

      toggleComplianceCheck: (checkId) =>
        set((state) => ({
          complianceChecks: state.complianceChecks.map((c) =>
            c.id === checkId ? { ...c, checked: !c.checked } : c
          ),
          auditEvents: [
            makeAudit('Compliance updated', 'Lead Reviewer (Demo)', checkId, 'Toggled pre-analysis data protection compliance item.', ''),
            ...state.auditEvents,
          ],
        })),

      updateReportSection: (sectionId, patch) =>
        set((state) => ({
          reportSections: state.reportSections.map((s) =>
            s.id === sectionId ? { ...s, ...patch, lastEdited: nowStamp().slice(0, 10) } : s
          ),
          auditEvents: [
            makeAudit('Report edited', 'Lead Reviewer (Demo)', sectionId, 'Edited final report section content or layout.', ''),
            ...state.auditEvents,
          ],
        })),

      updateReportCover: (patch) =>
        set((state) => ({
          reportCover: { ...state.reportCover, ...patch },
        })),

      markDeliverableAction: (readinessId, value) =>
        set((state) => ({
          readinessItems: state.readinessItems.map((r) =>
            r.id === readinessId ? { ...r, manualOverride: value } : r
          ),
        })),

      logExportEvent: (target, summary) =>
        set((state) => ({
          auditEvents: [
            makeAudit('Report exported', 'Demo User', target, summary, 'Client-side demo export generated locally.'),
            ...state.auditEvents,
          ],
        })),
    }),
    {
      name: 'rigorlens-demo-store-v1',
      version: 1,
    }
  )
);
