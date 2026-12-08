import { ArrowLeft, ArrowRight, Maximize2, MessageSquare, Minimize2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bar, BarChart, Cell, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { calculateAgreementMetrics } from '../../lib/agreement';
import {
  buildMatrixRows,
  computeEvidenceIntegrity,
  computeRigorDistribution,
} from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';

export default function PresentationPage() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  const project = useRigorStore((s) => s.project);
  const documents = useRigorStore((s) => s.documents);
  const unitMatches = useRigorStore((s) => s.unitMatches);
  const dimensions = useRigorStore((s) => s.dimensions);
  const constructs = useRigorStore((s) => s.constructs);
  const domains = useRigorStore((s) => s.domains);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const contentChanges = useRigorStore((s) => s.contentChanges);
  const differentiationRecords = useRigorStore((s) => s.differentiationRecords);
  const validationRecords = useRigorStore((s) => s.validationRecords);
  const findings = useRigorStore((s) => s.findings);

  const [slideIdx, setSlideIdx] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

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

  const slides = useMemo(
    () => [
      {
        title: '1. Research Purpose & Questions',
        eyebrow: 'EXECUTIVE READOUT · DEMO DATA',
        bullets: [
          'Compare Original Ready to Shine (PY24-25) with Reimagined Ready to Shine (PY25-26) by domain and construct.',
          'Document content added or removed across curriculum versions.',
          'Evaluate how differentiation for 3- and 4-year-olds changed upon preschool consolidation.',
        ],
        notes: 'Frame the readout around the three research questions in the Scope of Work and note that all numbers shown in this prototype are illustrative.',
      },
      {
        title: '2. Seven-Stage Comparison Methodology',
        eyebrow: 'METHODOLOGY',
        bullets: [
          '1. Framework approval → 2. Corpus inventory → 3. Unit matching crosswalk.',
          '4. AI-assisted coding under non-training enterprise terms → 5. Blind human validation.',
          '6. Citation-verified synthesis → 7. External report, matrix, and executive readout.',
        ],
        notes: 'Emphasize that every judgment traces to a page-level citation and blind validation precedes AI comparison.',
      },
      {
        title: '3. Illustrative Curriculum Corpus',
        eyebrow: 'SOURCE MATERIALS',
        bullets: [
          `Active source materials cataloged: ${documents.filter((d) => d.inventoryStatus !== 'Missing placeholder').length} documents.`,
          'Includes PY24-25 regional/age tracks, PY25-26 Preschool Units 00–12, Games & Routines, and ALFA guides.',
          `Unit matching crosswalk documents ${unitMatches.length} direct, partial, distributed, and unmatched relationships.`,
        ],
        notes: 'Highlight transparent tracking of missing-material placeholders.',
      },
      {
        title: '4. Approved Rigor Framework',
        eyebrow: `FRAMEWORK ${project.frameworkVersion}`,
        bullets: dimensions.map((d) => `${d.number}. ${d.name} (${d.indicators.length} indicators)`),
        notes: 'Remind stakeholders that Insufficient evidence is maintained as a separate state from No change.',
      },
      {
        title: '5. Overall Rigor Distribution (Illustrative)',
        eyebrow: 'QUANTITATIVE SUMMARY',
        chart: true,
        bullets: distribution.map((d) => `${d.label}: ${d.count} constructs`),
        notes: 'All counts derive dynamically from the local Rigor Matrix.',
      },
      {
        title: '6. Illustrative Findings by Domain',
        eyebrow: 'DOMAIN SYNTHESIS',
        bullets: domains.map((dom) => {
          const rows = matrixRows.filter((r) => r.domain.id === dom.id);
          const mr = rows.filter((r) => r.overallRating === 'more_rigorous').length;
          const lr = rows.filter((r) => r.overallRating === 'less_rigorous').length;
          return `${dom.name}: ${rows.length} constructs (${mr} MR, ${lr} LR)`;
        }),
        notes: 'Point out that Literacy and Math show both targeted rigor gains and specific trade-offs.',
      },
      {
        title: '7. Added & Removed Content',
        eyebrow: 'RESEARCH QUESTION 2',
        bullets: [
          `Added elements (${contentChanges.filter((c) => c.changeType === 'added').length}): e.g., Unit 00 Cultural Belonging, Plan-Do-Review inquiry boards.`,
          `Removed elements (${contentChanges.filter((c) => c.changeType === 'removed').length}): e.g., Opposite Freeze checklist, standalone 15-min 4K tracing.`,
          `Exploratory modified comparisons tracked separately (${contentChanges.filter((c) => c.changeType === 'modified').length}).`,
        ],
        notes: 'Clarify that Modified content is an exploratory view outside the five formal rating categories.',
      },
      {
        title: '8. Developmental Differentiation (Ages 3 & 4)',
        eyebrow: 'RESEARCH QUESTION 3',
        bullets: differentiationRecords.map((d) => `${d.constructName}: ${d.observation}`),
        notes: 'Single-format preschool units can expand or retain differentiation when ALFA guides script tiered scaffolding.',
      },
      {
        title: '9. Independent Human Validation',
        eyebrow: 'CREDIBILITY & RELIABILITY',
        bullets: [
          `Paired blind samples completed: ${agreement.totalHandCodedCount} of ${agreement.totalAiSampleCount} (Literacy & Mathematics).`,
          `Overall simple percentage agreement: ${agreement.overallAgreementPct}% (${agreement.exactMatches}/${agreement.totalHandCodedCount}).`,
          `Unresolved disagreements remaining for panel review: ${agreement.unresolvedDisagreements}.`,
        ],
        notes: 'State clearly that percentage agreement is computed directly without fabricating kappa statistics.',
      },
      {
        title: '10. Limitations & Citation Integrity',
        eyebrow: 'TRANSPARENCY',
        bullets: [
          `Evidence coverage: ${evidenceIntegrity.coveragePct}% (${evidenceIntegrity.citedValid}/${evidenceIntegrity.totalRatings} ratings verified).`,
          'Missing source pages automatically hold ratings at Insufficient evidence.',
          'All records shown here are illustrative prototype placeholders, not actual Acelero findings.',
        ],
        notes: 'Reinforce intellectual honesty regarding scope and missing documentation.',
      },
      {
        title: '11. Illustrative Executive Conclusions',
        eyebrow: 'SYNTHESIS',
        bullets: findings.slice(0, 4).map((f) => f.title),
        notes: 'Summarize actionable next steps for curriculum leads.',
      },
      {
        title: '12. Discussion & Questions',
        eyebrow: '45-MINUTE READOUT',
        bullets: [
          'Review framework approval & any unit-matching adjustments.',
          'Confirm adjudication decisions on optional vs. required 4-year-old extensions.',
          'Inspect live evidence drawer or download XLSX matrix & PDF report.',
        ],
        notes: 'Open floor for stakeholder Q&A; jump directly to /app/matrix if a specific construct is queried.',
      },
    ],
    [
      documents,
      unitMatches.length,
      project.frameworkVersion,
      dimensions,
      distribution,
      domains,
      matrixRows,
      contentChanges,
      differentiationRecords,
      agreement,
      evidenceIntegrity,
      findings,
    ]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setSlideIdx((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          navigate('/app/report');
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slides.length, navigate]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const slide = slides[slideIdx];
  const progressPct = Math.round(((slideIdx + 1) / slides.length) * 100);

  return (
    <div
      ref={containerRef}
      className="flex min-h-[78vh] flex-col justify-between border border-[#E5E3DC] bg-white"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E3DC] bg-[#F6F5F0] px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="font-serif-editorial text-lg text-[#202C35]">RigorLens Readout</span>
          <span className="border border-[#DDD0B0] bg-[#F6F1E4] px-2 py-0.5 font-mono-data text-[10px] text-[#745B29]">
            DEMO DATA — NOT ACTUAL FINDINGS
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNotes(!showNotes)}
            className="inline-flex items-center gap-1 border border-[#E5E3DC] bg-white px-2.5 py-1.5 text-xs text-[#202C35]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            {showNotes ? 'Hide notes' : 'Speaker notes'}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1 border border-[#E5E3DC] bg-white px-2.5 py-1.5 text-xs text-[#202C35]"
            aria-label="Toggle fullscreen presentation"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/app/report')}
            className="border border-[#E5E3DC] bg-white p-1.5 text-[#737A78] hover:text-[#202C35]"
            aria-label="Exit presentation mode"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Progress Line */}
      <div className="h-1 w-full bg-[#EFEEE8]">
        <div className="h-full bg-[#829589] transition-all duration-200" style={{ width: `${progressPct}%` }} />
      </div>

      {/* Slide Canvas */}
      <div className="flex-1 px-6 py-10 md:px-14 flex flex-col justify-center">
        <span className="font-mono-data text-xs uppercase tracking-wider text-[#829589]">
          {slide.eyebrow}
        </span>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35] sm:text-4xl">
          {slide.title}
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-start">
          <ul className={`space-y-4 ${slide.chart ? 'lg:col-span-6' : 'lg:col-span-10'}`}>
            {slide.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-[#202C35]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#829589]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {slide.chart && (
            <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-5 lg:col-span-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distribution}>
                  <XAxis dataKey="short" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Bar dataKey="count" barSize={28}>
                    {distribution.map((d) => (
                      <Cell key={d.key} fill={d.key === 'more_rigorous' ? '#2F684E' : '#829589'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Speaker Notes + Controls */}
      <div className="border-t border-[#E5E3DC] bg-[#F6F5F0]">
        {showNotes && (
          <div className="border-b border-[#E5E3DC] bg-[#EFEEE8]/70 px-6 py-3 text-xs text-[#202C35]">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">Speaker Notes: </span>
            {slide.notes}
          </div>
        )}
        <div className="flex items-center justify-between px-6 py-3 text-xs">
          <button
            type="button"
            disabled={slideIdx === 0}
            onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 border border-[#E5E3DC] bg-white px-4 py-2 font-medium text-[#202C35] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous
          </button>

          <span className="font-mono-data text-[#737A78]">
            Slide {slideIdx + 1} / {slides.length} · Use ← / → keys
          </span>

          <button
            type="button"
            disabled={slideIdx === slides.length - 1}
            onClick={() => setSlideIdx((i) => Math.min(slides.length - 1, i + 1))}
            className="inline-flex items-center gap-1.5 bg-[#202C35] px-4 py-2 font-medium text-white disabled:opacity-40"
          >
            Next
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
