import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { RatingBadge } from '../../components/ratings/RatingBadge';
import type { AuditEvent, StageStatus } from '../../data/types';
import { calculateAgreementMetrics } from '../../lib/agreement';
import {
  buildMatrixRows,
  computeEvidenceIntegrity,
  computeProjectMetrics,
  computeRigorDistribution,
} from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';

const BAR_COLORS: Record<string, string> = {
  more_rigorous: '#2F684E',
  less_rigorous: '#A96F58',
  no_change: '#737A78',
  new: '#3C6E8F',
  removed: '#8D4B4B',
  insufficient_evidence: '#9C7B38',
};

export default function OverviewPage() {
  const navigate = useNavigate();
  const project = useRigorStore((s) => s.project);
  const documents = useRigorStore((s) => s.documents);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const validationRecords = useRigorStore((s) => s.validationRecords);
  const constructs = useRigorStore((s) => s.constructs);
  const domains = useRigorStore((s) => s.domains);
  const unitMatches = useRigorStore((s) => s.unitMatches);
  const auditEvents = useRigorStore((s) => s.auditEvents);
  const updateStageStatus = useRigorStore((s) => s.updateStageStatus);

  const [selectedActivity, setSelectedActivity] = useState<AuditEvent | null>(null);

  const metrics = useMemo(
    () =>
      computeProjectMetrics({
        documents,
        codingRecords,
        evidence,
        validationRecords,
        constructs,
        unitMatchesCount: unitMatches.length,
        frameworkStatus: project.frameworkStatus,
      }),
    [documents, codingRecords, evidence, validationRecords, constructs, unitMatches.length, project.frameworkStatus]
  );

  const matrixRows = useMemo(
    () => buildMatrixRows(constructs, domains, codingRecords, evidence),
    [constructs, domains, codingRecords, evidence]
  );

  const rigorDist = useMemo(() => computeRigorDistribution(matrixRows), [matrixRows]);
  const evidenceIntegrity = useMemo(
    () => computeEvidenceIntegrity(codingRecords, evidence),
    [codingRecords, evidence]
  );
  const agreement = useMemo(() => calculateAgreementMetrics(validationRecords), [validationRecords]);

  const domainTable = useMemo(
    () =>
      domains.map((dom) => {
        const rows = matrixRows.filter((r) => r.domain.id === dom.id);
        return {
          domain: dom,
          total: rows.length,
          mr: rows.filter((r) => r.overallRating === 'more_rigorous').length,
          lr: rows.filter((r) => r.overallRating === 'less_rigorous').length,
          nc: rows.filter((r) => r.overallRating === 'no_change').length,
          other: rows.filter(
            (r) =>
              r.overallRating === 'new' ||
              r.overallRating === 'removed' ||
              r.overallRating === 'insufficient_evidence'
          ).length,
        };
      }),
    [domains, matrixRows]
  );

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-[#E5E3DC] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
            PROJECT OVERVIEW
          </span>
          <span className="border border-[#DDD0B0] bg-[#F6F1E4] px-2.5 py-1 font-mono-data text-[11px] font-medium text-[#745B29]">
            {project.demoNotice}
          </span>
        </div>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#737A78]">{project.description}</p>
      </div>

      {/* 5 Primary Indicators */}
      <section aria-label="Illustrative Project Summary Indicators">
        <div className="grid gap-px border border-[#E5E3DC] bg-[#E5E3DC] sm:grid-cols-2 lg:grid-cols-5">
          <Link to="/app/library" className="bg-white p-4 hover:bg-[#EFEEE8]/60 transition-colors">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
              Source materials inventoried
            </span>
            <p className="mt-2 font-mono-data text-2xl font-medium text-[#202C35]">
              {metrics.sourceMaterialsCount}
            </p>
            <p className="mt-1 text-[11px] text-[#737A78]">
              {metrics.reviewedDocsCount} reviewed (illustrative)
            </p>
          </Link>

          <Link to="/app/mapping" className="bg-white p-4 hover:bg-[#EFEEE8]/60 transition-colors">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
              Matched curriculum units
            </span>
            <p className="mt-2 font-mono-data text-2xl font-medium text-[#202C35]">
              {metrics.matchedUnitsCount}
            </p>
            <p className="mt-1 text-[11px] text-[#737A78]">Across direct, partial & unmatched</p>
          </Link>

          <Link to="/app/matrix" className="bg-white p-4 hover:bg-[#EFEEE8]/60 transition-colors">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
              Constructs evaluated
            </span>
            <p className="mt-2 font-mono-data text-2xl font-medium text-[#202C35]">
              {metrics.constructsEvaluatedCount}
            </p>
            <p className="mt-1 text-[11px] text-[#737A78]">
              {metrics.totalCodingCount} dimension ratings
            </p>
          </Link>

          <Link to="/app/evidence" className="bg-white p-4 hover:bg-[#EFEEE8]/60 transition-colors">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
              Ratings with evidence
            </span>
            <p className="mt-2 font-mono-data text-2xl font-medium text-[#202C35]">
              {evidenceIntegrity.coveragePct}%
            </p>
            <p className="mt-1 text-[11px] text-[#737A78]">
              {evidenceIntegrity.citedValid} verified · {evidenceIntegrity.missingOrInvalid} flagged
            </p>
          </Link>

          <Link to="/app/validation" className="bg-white p-4 hover:bg-[#EFEEE8]/60 transition-colors">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">
              Human validation coverage
            </span>
            <p className="mt-2 font-mono-data text-2xl font-medium text-[#202C35]">
              {agreement.totalHandCodedCount}/{agreement.totalAiSampleCount}
            </p>
            <p className="mt-1 text-[11px] text-[#737A78]">
              {agreement.overallAgreementPct}% paired agreement (demo)
            </p>
          </Link>
        </div>
      </section>

      {/* Interactive Research Progress Tracker */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-4">
          <div>
            <h2 className="font-serif-editorial text-xl text-[#202C35]">Research Workflow Progress</h2>
            <p className="text-xs text-[#737A78]">
              Interactive stage status tracker synchronized with your demonstration session.
            </p>
          </div>
          <Link to="/app/framework" className="text-xs font-medium text-[#202C35] underline">
            Open Framework Builder →
          </Link>
        </div>

        <div className="mt-4 divide-y divide-[#E5E3DC]">
          {project.stages.map((stage, i) => (
            <div key={stage.id} className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="font-mono-data text-xs text-[#829589] mt-0.5">0{i + 1}</span>
                <div>
                  <p className="text-sm font-medium text-[#202C35]">{stage.label}</p>
                  <p className="text-xs text-[#737A78]">{stage.description}</p>
                </div>
              </div>
              <select
                aria-label={`Status for ${stage.label}`}
                value={stage.status}
                onChange={(e) => updateStageStatus(stage.id, e.target.value as StageStatus)}
                className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs font-medium text-[#202C35]"
              >
                <option value="Complete">Complete</option>
                <option value="Approved (demo state)">Approved (demo state)</option>
                <option value="In review">In review</option>
                <option value="In progress">In progress</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          ))}
        </div>
      </section>

      {/* Visualizations Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* A. Rigor Distribution */}
        <section className="border border-[#E5E3DC] bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif-editorial text-xl text-[#202C35]">Illustrative Rigor Distribution</h2>
              <p className="text-xs text-[#737A78]">
                Derived from actual local construct summaries (n = {matrixRows.length}).
              </p>
            </div>
            <Link to="/app/matrix" className="text-xs font-medium text-[#202C35] underline">
              Matrix →
            </Link>
          </div>

          <div className="mt-5 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rigorDist} layout="vertical" margin={{ left: 10, right: 20, top: 4, bottom: 4 }}>
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#737A78' }} />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={130}
                  tick={{ fontSize: 11, fill: '#202C35' }}
                />
                <Tooltip
                  formatter={(value) => [`${value} constructs (demo)`, 'Count']}
                  contentStyle={{ border: '1px solid #E5E3DC', borderRadius: 0, fontSize: 12 }}
                />
                <Bar dataKey="count" barSize={18}>
                  {rigorDist.map((entry) => (
                    <Cell key={entry.key} fill={BAR_COLORS[entry.key] ?? '#829589'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="sr-only">
            Illustrative rigor counts: {rigorDist.map((d) => `${d.label}: ${d.count}`).join(', ')}.
          </p>
        </section>

        {/* C & D: Evidence Coverage + Validation Agreement */}
        <div className="space-y-6 lg:col-span-6">
          <section className="border border-[#E5E3DC] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-editorial text-xl text-[#202C35]">Evidence Coverage</h2>
              <span className="font-mono-data text-sm font-medium text-[#2F684E]">
                {evidenceIntegrity.coveragePct}%
              </span>
            </div>
            <p className="mt-1 text-xs text-[#737A78]">
              Proportion of illustrative dimension ratings backed by valid page-referenced citations.
            </p>
            <div className="mt-4 h-2.5 w-full bg-[#EFEEE8]">
              <div
                className="h-full bg-[#829589] transition-all"
                style={{ width: `${evidenceIntegrity.coveragePct}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#737A78]">
              <span>{evidenceIntegrity.citedValid} verified citations</span>
              <span>{evidenceIntegrity.missingOrInvalid} requiring source verification</span>
            </div>
          </section>

          <section className="border border-[#E5E3DC] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-editorial text-xl text-[#202C35]">Validation Agreement (Illustrative)</h2>
              <span className="font-mono-data text-sm font-medium text-[#202C35]">
                {agreement.overallAgreementPct}%
              </span>
            </div>
            <p className="mt-1 text-xs text-[#737A78]">
              Exact agreement between AI suggestions and blind human coding ({agreement.exactMatches} of{' '}
              {agreement.totalHandCodedCount} paired ratings).
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              {agreement.bySubject.map((sub) => (
                <div key={sub.subject} className="border border-[#E5E3DC] bg-[#F6F5F0] p-3">
                  <span className="text-[#737A78]">{sub.label}</span>
                  <p className="mt-1 font-mono-data text-base font-medium text-[#202C35]">
                    {sub.pct}% ({sub.matches}/{sub.total})
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* B. Domain Comparison Table */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <div>
            <h2 className="font-serif-editorial text-xl text-[#202C35]">Illustrative Domain Comparison</h2>
            <p className="text-xs text-[#737A78]">Click any domain row to filter the Rigor Comparison Matrix.</p>
          </div>
          <RatingBadge rating="more_rigorous" compact />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-y border-[#E5E3DC] bg-[#F6F5F0] font-mono-data text-[11px] uppercase text-[#737A78]">
                <th className="px-3 py-2.5">Domain</th>
                <th className="px-3 py-2.5">Constructs</th>
                <th className="px-3 py-2.5">More rigorous</th>
                <th className="px-3 py-2.5">Less rigorous</th>
                <th className="px-3 py-2.5">No change</th>
                <th className="px-3 py-2.5">New / Rem / IE</th>
                <th className="px-3 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E3DC]">
              {domainTable.map((row) => (
                <tr
                  key={row.domain.id}
                  onClick={() => navigate(`/app/matrix?domain=${row.domain.id}`)}
                  className="cursor-pointer hover:bg-[#F6F5F0] transition-colors"
                >
                  <td className="px-3 py-3 font-medium text-[#202C35]">{row.domain.name}</td>
                  <td className="px-3 py-3 font-mono-data">{row.total}</td>
                  <td className="px-3 py-3 font-mono-data text-[#26543F]">{row.mr}</td>
                  <td className="px-3 py-3 font-mono-data text-[#8B422E]">{row.lr}</td>
                  <td className="px-3 py-3 font-mono-data text-[#434D54]">{row.nc}</td>
                  <td className="px-3 py-3 font-mono-data text-[#737A78]">{row.other}</td>
                  <td className="px-3 py-3 text-right">
                    <span className="inline-flex items-center gap-1 font-medium text-[#202C35]">
                      Inspect <ArrowRight className="h-3 w-3" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Research Activity */}
      <section className="border border-[#E5E3DC] bg-white p-6">
        <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-4">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">Recent Research Activity</h2>
          <Link to="/app/methodology" className="text-xs font-medium text-[#202C35] underline">
            Full Audit Log →
          </Link>
        </div>

        <div className="mt-4 divide-y divide-[#E5E3DC]">
          {auditEvents.slice(0, 6).map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => setSelectedActivity(selectedActivity?.id === ev.id ? null : ev)}
              className="flex w-full items-start justify-between gap-4 py-3 text-left hover:bg-[#F6F5F0] px-2 transition-colors"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#829589]" />
                <div>
                  <p className="text-xs font-medium text-[#202C35]">
                    {ev.type} — <span className="text-[#737A78]">{ev.target}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#737A78]">{ev.summary}</p>
                  {selectedActivity?.id === ev.id && (
                    <div className="mt-2 border-l-2 border-[#829589] pl-3 text-xs text-[#202C35]">
                      {ev.details || 'No additional detail recorded.'} (Actor: {ev.actor})
                    </div>
                  )}
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono-data text-[11px] text-[#737A78]">
                <Clock className="h-3 w-3" />
                {ev.timestamp}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
