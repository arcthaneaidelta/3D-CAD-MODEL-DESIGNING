import { ArrowRight, Info } from 'lucide-react';
import { useState } from 'react';
import { EvidenceDrawer } from '../../components/evidence/EvidenceDrawer';
import type { DifferentiationObservation } from '../../data/types';
import { useRigorStore } from '../../store/useRigorStore';

const OBS_STYLE: Record<DifferentiationObservation, string> = {
  'Differentiation expanded': 'border-[#B9D2C4] bg-[#EBF3EE] text-[#26543F]',
  'Differentiation retained': 'border-[#B9D2C4] bg-[#EBF3EE]/70 text-[#26543F]',
  'Shared expectations with differentiated scaffolding': 'border-[#BDD0DD] bg-[#EAF0F4] text-[#2A536E]',
  'Differentiation reduced': 'border-[#DFBCB0] bg-[#F7ECE8] text-[#8B422E]',
  'No identifiable differentiation': 'border-[#D4D2C9] bg-[#EFEFEA] text-[#434D54]',
  'Insufficient evidence': 'border-[#DDD0B0] bg-[#F6F1E4] text-[#745B29]',
};

export default function DifferentiationPage() {
  const differentiationRecords = useRigorStore((s) => s.differentiationRecords);

  const [ageView, setAgeView] = useState<'age3' | 'age4' | 'both'>('both');
  const [selectedId, setSelectedId] = useState<string>(differentiationRecords[0]?.id ?? '');
  const [drawerConstructId, setDrawerConstructId] = useState<string | null>(null);

  const active =
    differentiationRecords.find((r) => r.id === selectedId) ?? differentiationRecords[0];

  if (!active) return null;

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E5E3DC] pb-5">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          DEVELOPMENTAL DIFFERENTIATION ANALYZER · RESEARCH QUESTION 3
        </span>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif-editorial text-3xl text-[#202C35]">
              3-Year-Old & 4-Year-Old Differentiation Analysis
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-[#737A78]">
              Evaluates how age-specific Ready to Shine versions compare with consolidated Reimagined Ready to Shine preschool units. A single preschool format is never penalized without inspecting actual scaffolding evidence.
            </p>
          </div>

          {/* 13.2 Age Comparison Switcher */}
          <div className="inline-flex border border-[#E5E3DC] bg-white p-0.5" role="group" aria-label="Age comparison selector">
            {(
              [
                { id: 'age3', label: 'Age 3' },
                { id: 'age4', label: 'Age 4' },
                { id: 'both', label: 'Compare both' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAgeView(opt.id)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  ageView === opt.id ? 'bg-[#202C35] text-white' : 'text-[#202C35] hover:bg-[#F6F5F0]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Construct Selector Strip */}
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {differentiationRecords.map((rec) => (
          <button
            key={rec.id}
            type="button"
            onClick={() => setSelectedId(rec.id)}
            className={`border p-3.5 text-left transition-colors ${
              active.id === rec.id
                ? 'border-[#202C35] bg-white'
                : 'border-[#E5E3DC] bg-[#F6F5F0]/70 hover:bg-white'
            }`}
          >
            <span className={`inline-block border px-2 py-0.5 font-mono-data text-[10px] ${OBS_STYLE[rec.observation]}`}>
              {rec.observation}
            </span>
            <p className="mt-2 font-serif-editorial text-base text-[#202C35]">{rec.constructName}</p>
          </button>
        ))}
      </div>

      {/* 13.1 Main Comparison Areas */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border border-[#E5E3DC] bg-white p-6 space-y-4">
          <div className="border-b border-[#E5E3DC] pb-3">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
              Original Ready to Shine · {active.originalRef}
            </span>
            <h2 className="mt-1 font-serif-editorial text-xl text-[#202C35]">
              Age-Specific Tracks (3-Year-Old & 4K)
            </h2>
          </div>

          {(ageView === 'age3' || ageView === 'both') && (
            <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 text-xs space-y-1.5">
              <p className="font-mono-data text-[11px] font-medium text-[#202C35]">AGE 3 EXPECTATIONS</p>
              <p><strong>Expectations:</strong> {active.age3Summary.expectations}</p>
              <p><strong>Cognitive demand:</strong> {active.age3Summary.cognitiveDemand}</p>
              <p><strong>Instructional support:</strong> {active.age3Summary.instructionalSupport}</p>
              <p><strong>Activity complexity:</strong> {active.age3Summary.activityComplexity}</p>
              <p><strong>Independence:</strong> {active.age3Summary.independence}</p>
              <p><strong>Progression:</strong> {active.age3Summary.progression}</p>
            </div>
          )}

          {(ageView === 'age4' || ageView === 'both') && (
            <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 text-xs space-y-1.5">
              <p className="font-mono-data text-[11px] font-medium text-[#202C35]">AGE 4 / 4K EXPECTATIONS</p>
              <p><strong>Expectations:</strong> {active.age4Summary.expectations}</p>
              <p><strong>Cognitive demand:</strong> {active.age4Summary.cognitiveDemand}</p>
              <p><strong>Instructional support:</strong> {active.age4Summary.instructionalSupport}</p>
              <p><strong>Activity complexity:</strong> {active.age4Summary.activityComplexity}</p>
              <p><strong>Independence:</strong> {active.age4Summary.independence}</p>
              <p><strong>Progression:</strong> {active.age4Summary.progression}</p>
            </div>
          )}
        </section>

        <section className="border border-[#829589] bg-white p-6 space-y-4">
          <div className="border-b border-[#E5E3DC] pb-3">
            <span className="font-mono-data text-[10px] uppercase text-[#26543F]">
              Reimagined Ready to Shine · {active.rrtsRef}
            </span>
            <h2 className="mt-1 font-serif-editorial text-xl text-[#202C35]">
              Single Preschool Curriculum + Scaffolding
            </h2>
          </div>

          <div className="border border-[#B9D2C4] bg-[#EBF3EE]/40 p-4 text-xs space-y-2">
            <p><strong>Shared learning expectations:</strong> {active.rrtsSummary.sharedExpectations}</p>
            <p><strong>Differentiation strategies:</strong> {active.rrtsSummary.differentiationStrategies}</p>
            <p><strong>Teacher scaffolding guidance:</strong> {active.rrtsSummary.scaffoldingGuidance}</p>
            <p><strong>Cognitive demand:</strong> {active.rrtsSummary.cognitiveDemand}</p>
            <p><strong>Activity complexity:</strong> {active.rrtsSummary.activityComplexity}</p>
            <p><strong>Developmental progression:</strong> {active.rrtsSummary.progression}</p>
          </div>

          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-medium text-[#202C35]">
              <Info className="h-3.5 w-3.5 text-[#829589]" />
              <span>Reviewer Interpretation ({active.observation})</span>
            </div>
            <p className="text-[#737A78]">{active.reviewerInterpretation}</p>
            <button
              type="button"
              onClick={() => setDrawerConstructId(active.constructId)}
              className="mt-2 inline-flex items-center gap-1 font-medium text-[#202C35] underline"
            >
              Inspect linked source evidence <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </section>
      </div>

      {/* 13.4 Developmental Progression Visualization */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-editorial text-xl text-[#202C35]">
              Illustrative Developmental Progression
            </h2>
            <p className="text-xs text-[#737A78]">
              Example construct: {active.constructName} — Increasing independence across developmental stages (illustrative only).
            </p>
          </div>
          <span className="font-mono-data text-[10px] text-[#737A78]">DEMO ILLUSTRATION</span>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {active.progressionSteps.map((step, i) => (
            <div key={step.stage} className="relative border border-[#E5E3DC] bg-[#F6F5F0] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-data text-[10px] uppercase text-[#829589]">
                  Stage 0{i + 1} · {step.stage}
                </span>
              </div>
              <h3 className="mt-1.5 text-sm font-semibold text-[#202C35]">{step.step}</h3>
              <p className="mt-1 text-xs text-[#737A78]">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 13.3 Eight Differentiation Dimensions Table */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <h2 className="font-serif-editorial text-xl text-[#202C35]">
          Eight Proposed Differentiation Dimensions
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-y border-[#E5E3DC] bg-[#F6F5F0] font-mono-data text-[10px] uppercase text-[#737A78]">
                <th className="px-3 py-2.5">Analytical Dimension</th>
                {(ageView === 'age3' || ageView === 'both') && <th className="px-3 py-2.5">Original Age 3</th>}
                {(ageView === 'age4' || ageView === 'both') && <th className="px-3 py-2.5">Original Age 4 / 4K</th>}
                <th className="px-3 py-2.5">Reimagined RRTS Treatment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E3DC]">
              {active.eightDimensions.map((row) => (
                <tr key={row.dimension} className="hover:bg-[#F6F5F0]/60">
                  <td className="px-3 py-2.5 font-medium text-[#202C35]">{row.dimension}</td>
                  {(ageView === 'age3' || ageView === 'both') && (
                    <td className="px-3 py-2.5 text-[#737A78]">{row.age3Original}</td>
                  )}
                  {(ageView === 'age4' || ageView === 'both') && (
                    <td className="px-3 py-2.5 text-[#737A78]">{row.age4Original}</td>
                  )}
                  <td className="px-3 py-2.5 text-[#202C35]">{row.rrtsTreatment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <EvidenceDrawer constructId={drawerConstructId} onClose={() => setDrawerConstructId(null)} />
    </div>
  );
}
