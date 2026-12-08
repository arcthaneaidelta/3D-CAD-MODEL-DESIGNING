import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileSpreadsheet,
  FileText,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppFooter } from '../../components/navigation/AppFooter';
import { HeroComposition3D } from './HeroComposition3D';
import { LoadingScreen } from './LoadingScreen';

const RESEARCH_DIMENSIONS = [
  {
    id: 'coverage',
    title: 'Coverage & dosage',
    summary: 'Instructional frequency, duration, repetition, and distribution across the academic year.',
    metric: '5 indicators',
  },
  {
    id: 'cognitive',
    title: 'Cognitive demand',
    summary: 'Shifts from recognition and recall toward reasoning, problem-solving, and independent transfer.',
    metric: '7 indicators',
  },
  {
    id: 'explicitness',
    title: 'Explicitness',
    summary: 'Clarity of objectives, teacher modeling, guided scaffolding, and gradual release.',
    metric: '6 indicators',
  },
  {
    id: 'progression',
    title: 'Developmental progression',
    summary: 'Year-long complexity build and concrete differentiation for 3- and 4-year-olds.',
    metric: '6 indicators',
  },
  {
    id: 'standards',
    title: 'Standards alignment',
    summary: 'Consistency with RRTS learning standards and the Head Start ELOF.',
    metric: '4 indicators',
  },
];

const SEVEN_STAGES = [
  {
    num: '01',
    title: 'Define rigor',
    desc: 'Propose dimensions, rating definitions, and Insufficient evidence safeguards for approval.',
  },
  {
    num: '02',
    title: 'Inventory source materials',
    desc: 'Catalog regional PY24-25 versions, PY25-26 Units 00–12, ALFA guides, and missing placeholders.',
  },
  {
    num: '03',
    title: 'Match curriculum units',
    desc: 'Document direct, partial, distributed, and unmatched unit relationships before scoring.',
  },
  {
    num: '04',
    title: 'AI-assisted coding',
    desc: 'Generate structured, passage-linked ratings under enterprise non-training terms.',
  },
  {
    num: '05',
    title: 'Independent human validation',
    desc: 'Blind human coding on ≥2 units per curriculum across literacy and math prior to reveal.',
  },
  {
    num: '06',
    title: 'Evidence-based synthesis',
    desc: 'Reconcile disagreements and trace domain conclusions back to page-level citations.',
  },
  {
    num: '07',
    title: 'Reporting & readout',
    desc: 'Deliver a 6–10 page external report, XLSX rigor matrix, and 45-minute executive readout.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [showLoader, setShowLoader] = useState(() => !sessionStorage.getItem('rigorlens-loaded'));
  const [activeStage, setActiveStage] = useState(0);
  const [selectedDim, setSelectedDim] = useState(RESEARCH_DIMENSIONS[0].id);

  const handleLoaderDone = () => {
    sessionStorage.setItem('rigorlens-loaded', '1');
    setShowLoader(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F5F0] text-[#202C35]">
      {showLoader && <LoadingScreen onComplete={handleLoaderDone} />}

      {/* Live Ambient CSS Background (no video, no heavy canvas) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="editorial-grid-bg absolute inset-0 opacity-80" />
        <div className="paper-grain absolute inset-0 opacity-60" />
        <div
          className="animate-ambient-drift absolute -left-24 top-10 h-96 w-96 rounded-full opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(130,149,137,0.18) 0%, transparent 70%)' }}
        />
        <div
          className="animate-ambient-drift absolute -right-24 bottom-16 h-[28rem] w-[28rem] rounded-full opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(197,185,165,0.25) 0%, transparent 70%)',
            animationDelay: '4s',
          }}
        />
      </div>

      {/* Top Editorial Navigation */}
      <header className="relative z-10 border-b border-[#E5E3DC] bg-[#F6F5F0]/90 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="inline-block h-3 w-3 bg-[#202C35]" aria-hidden="true" />
            <span className="font-serif-editorial text-xl tracking-tight">RigorLens</span>
            <span className="hidden sm:inline-block border border-[#DDD0B0] bg-[#F6F1E4] px-2 py-0.5 font-mono-data text-[10px] text-[#745B29]">
              ILLUSTRATIVE PROTOTYPE
            </span>
          </div>
          <nav className="flex items-center gap-5 text-xs font-medium">
            <a href="#methodology-process" className="hidden md:inline text-[#737A78] hover:text-[#202C35]">
              Methodology
            </a>
            <Link to="/app/matrix" className="hidden sm:inline text-[#737A78] hover:text-[#202C35]">
              Rigor Matrix
            </Link>
            <Link to="/app/validation" className="hidden sm:inline text-[#737A78] hover:text-[#202C35]">
              Validation Studio
            </Link>
            <button
              type="button"
              onClick={() => navigate('/app/overview')}
              className="bg-[#202C35] px-4 py-2 text-xs font-medium text-white hover:bg-[#31414D] transition-colors"
            >
              Open Workspace
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 border-b border-[#E5E3DC]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.18em] text-[#829589]">
              EVIDENCE-FIRST CURRICULUM ANALYSIS
            </p>
            <h1 className="mt-4 font-serif-editorial text-4xl leading-[1.12] text-[#202C35] sm:text-5xl lg:text-[3.25rem]">
              Understand what changed. Measure what matters.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#737A78]">
              An integrated research workspace for comparing curriculum rigor, tracing evidence, validating AI-assisted analysis, and translating findings into defensible conclusions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/app/overview')}
                className="inline-flex items-center gap-2 bg-[#202C35] px-6 py-3 text-sm font-medium text-white hover:bg-[#31414D] transition-colors"
              >
                Explore the research workspace
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#methodology-process"
                className="inline-flex items-center gap-2 border border-[#C5B9A5] bg-white px-5 py-3 text-sm font-medium text-[#202C35] hover:bg-[#EFEEE8] transition-colors"
              >
                See how the methodology works
              </a>
            </div>

            <p className="mt-6 font-mono-data text-xs text-[#737A78]">
              Structured analysis · Human validation · Source-level evidence
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroComposition3D />
          </div>
        </div>
      </section>

      {/* Section A — The Research Challenge */}
      <section className="relative z-10 border-b border-[#E5E3DC] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
              01 · The Research Challenge
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl text-[#202C35] sm:text-4xl">
              Curriculum changes deserve more than a surface-level comparison.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#737A78]">
              When an early childhood curriculum evolves from age-specific tracks into a unified preschool scope, redesigns can alter instructional dosage, cognitive depth, teacher explicitness, developmental scaffolding, and standards alignment in uneven ways.
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-[#E5E3DC] bg-[#E5E3DC] sm:grid-cols-2 lg:grid-cols-5">
            {RESEARCH_DIMENSIONS.map((dim, i) => (
              <motion.div
                key={dim.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="bg-[#F6F5F0] p-5"
              >
                <span className="font-mono-data text-[11px] text-[#829589]">0{i + 1}</span>
                <h3 className="mt-2 font-serif-editorial text-lg text-[#202C35]">{dim.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#737A78]">{dim.summary}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section B — The 7-Stage Research Process */}
      <section id="methodology-process" className="relative z-10 border-b border-[#E5E3DC] bg-[#F6F5F0]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
                02 · Seven-Stage Methodology
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
                From framework approval to defensible external readout
              </h2>
            </div>
            <p className="text-xs text-[#737A78]">Select or hover any stage to inspect its verification rule.</p>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-7">
            {SEVEN_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className={`border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#202C35] bg-white'
                      : 'border-[#E5E3DC] bg-[#EFEEE8]/60 hover:bg-white'
                  }`}
                >
                  <span className="font-mono-data text-xs text-[#829589]">{stage.num}</span>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#202C35]">{stage.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#737A78] md:hidden">{stage.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 hidden border border-[#E5E3DC] bg-white p-5 md:flex items-center justify-between gap-6">
            <div>
              <span className="font-mono-data text-xs text-[#829589]">
                Stage {SEVEN_STAGES[activeStage].num} · {SEVEN_STAGES[activeStage].title}
              </span>
              <p className="mt-1 text-sm text-[#202C35]">{SEVEN_STAGES[activeStage].desc}</p>
            </div>
            <Link
              to="/app/overview"
              className="shrink-0 border border-[#E5E3DC] px-3.5 py-2 text-xs font-medium text-[#202C35] hover:bg-[#F6F5F0]"
            >
              Inspect in workspace →
            </Link>
          </div>
        </div>
      </section>

      {/* Section C — Five Dimensions of Rigor */}
      <section className="relative z-10 border-b border-[#E5E3DC] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
            03 · Analytical Architecture
          </p>
          <h2 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
            Five dimensions of rigor — never collapsed into one opaque score
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {RESEARCH_DIMENSIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDim(d.id)}
                  className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors ${
                    selectedDim === d.id
                      ? 'border-[#202C35] bg-[#202C35] text-white'
                      : 'border-[#E5E3DC] bg-[#F6F5F0] text-[#202C35] hover:bg-[#EFEEE8]'
                  }`}
                >
                  <span className="text-sm font-medium">{d.title}</span>
                  <span className="font-mono-data text-[11px] opacity-80">{d.metric}</span>
                </button>
              ))}
            </div>

            <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-6 lg:col-span-7 flex flex-col justify-between">
              {(() => {
                const dim = RESEARCH_DIMENSIONS.find((d) => d.id === selectedDim) ?? RESEARCH_DIMENSIONS[0];
                return (
                  <div>
                    <span className="font-mono-data text-xs uppercase text-[#829589]">
                      Selected Dimension · {dim.metric}
                    </span>
                    <h3 className="mt-2 font-serif-editorial text-2xl text-[#202C35]">{dim.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#737A78]">{dim.summary}</p>
                    <div className="mt-6 border-t border-[#E5E3DC] pt-4 text-xs text-[#202C35]">
                      Every construct receives a formal rating (More rigorous, Less rigorous, No change, New, Removed, or Insufficient evidence) per dimension, with explicit conflict rules governing overall summaries.
                    </div>
                  </div>
                );
              })()}
              <div className="mt-6">
                <Link
                  to="/app/framework"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#202C35] underline decoration-[#829589]"
                >
                  Configure framework & indicators
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section D & E — Evidence Before Conclusions + Human Judgment & AI */}
      <section className="relative z-10 border-b border-[#E5E3DC] bg-[#F6F5F0]">
        <div className="mx-auto max-w-7xl px-6 py-16 space-y-16">
          {/* Section D */}
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
                04 · Evidence Before Conclusions
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
                Every matrix cell traces directly to unit, lesson, and page.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#737A78]">
                Finalized ratings cannot stand without a verified source citation. Incomplete or unverified passages are automatically flagged as Insufficient evidence so missing documentation is never mistaken for curriculum parity.
              </p>
            </div>
            <div className="lg:col-span-7 border border-[#E5E3DC] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-3">
                <span className="font-mono-data text-xs text-[#737A78]">ILLUSTRATIVE CITATION LINK · EVID-06</span>
                <span className="border border-[#B9D2C4] bg-[#EBF3EE] px-2.5 py-0.5 font-mono-data text-xs text-[#26543F]">
                  MR · More rigorous
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#202C35]">
                &ldquo;[Illustrative] After comparing two tower heights, the educator asks &lsquo;How do you know this set has more?&rsquo; and models two distinct verification strategies.&rdquo;
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#737A78]">
                <span className="font-mono-data">Source: RRTS-U03 · Lesson 02 · Page 18</span>
                <Link to="/app/evidence" className="font-medium text-[#202C35] underline">
                  Inspect Evidence Library →
                </Link>
              </div>
            </div>
          </div>

          {/* Section E */}
          <div>
            <div className="max-w-2xl">
              <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
                05 · Human Judgment & AI Validation
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
                Blind human validation before AI reconciliation
              </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="border border-[#E5E3DC] bg-white p-6">
                <Sparkles className="h-5 w-5 text-[#829589]" />
                <h3 className="mt-3 font-serif-editorial text-xl">AI-Assisted Coding</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#737A78]">
                  Deterministic coding passes extract evidence-linked suggestions across constructs under enterprise zero-training terms.
                </p>
              </div>
              <div className="border border-[#202C35] bg-[#EFEEE8] p-6">
                <Scale className="h-5 w-5 text-[#202C35]" />
                <h3 className="mt-3 font-serif-editorial text-xl">Reconciliation & Audit</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#737A78]">
                  Stage B reveals AI vs. human pairs, computes exact percentage agreement, and documents adjudication rationales.
                </p>
              </div>
              <div className="border border-[#E5E3DC] bg-white p-6">
                <ShieldCheck className="h-5 w-5 text-[#A96F58]" />
                <h3 className="mt-3 font-serif-editorial text-xl">Independent Validation</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#737A78]">
                  Human reviewers code at least two units per curriculum across literacy and math without seeing AI suggestions first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section F — Final Deliverables */}
      <section className="relative z-10 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
            06 · Client-Ready Deliverables
          </p>
          <h2 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
            Built to produce externally citable artifacts
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Link
              to="/app/report"
              className="group border border-[#E5E3DC] bg-[#F6F5F0] p-6 transition-colors hover:border-[#202C35]"
            >
              <FileText className="h-5 w-5 text-[#202C35]" />
              <h3 className="mt-3 font-serif-editorial text-xl text-[#202C35]">External Research Report</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#737A78]">
                6–10 page publication-grade PDF preview with running headers, citations, charts, and appendices.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#202C35]">
                Open Report Studio <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              to="/app/matrix"
              className="group border border-[#E5E3DC] bg-[#F6F5F0] p-6 transition-colors hover:border-[#202C35]"
            >
              <FileSpreadsheet className="h-5 w-5 text-[#829589]" />
              <h3 className="mt-3 font-serif-editorial text-xl text-[#202C35]">Rigor Comparison Matrix</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#737A78]">
                Filterable research spreadsheet with side-drawer evidence traces and client-side CSV & XLSX export.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#202C35]">
                Open Rigor Matrix <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              to="/app/methodology"
              className="group border border-[#E5E3DC] bg-[#F6F5F0] p-6 transition-colors hover:border-[#202C35]"
            >
              <Layers className="h-5 w-5 text-[#A96F58]" />
              <h3 className="mt-3 font-serif-editorial text-xl text-[#202C35]">Methodology Appendix</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#737A78]">
                Full AI model documentation, prompt library with version comparison, data compliance, and audit trail.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#202C35]">
                Inspect Audit Trail <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <AppFooter />
      </div>
    </div>
  );
}
