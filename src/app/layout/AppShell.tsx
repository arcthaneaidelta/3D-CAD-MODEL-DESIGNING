import {
  BookOpen,
  CheckSquare,
  Compass,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  GitCompare,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Library,
  Menu,
  MonitorPlay,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ConfirmDialog } from '../../components/dialogs/ConfirmDialog';
import { IntroGuideModal } from '../../components/dialogs/IntroGuideModal';
import { AppFooter } from '../../components/navigation/AppFooter';
import { computeProjectMetrics } from '../../store/selectors';
import { useRigorStore } from '../../store/useRigorStore';

const NAV_ITEMS = [
  { to: '/app/overview', label: 'Overview', icon: LayoutDashboard },
  { to: '/app/framework', label: 'Research Framework', icon: Compass },
  { to: '/app/library', label: 'Curriculum Library', icon: Library },
  { to: '/app/mapping', label: 'Curriculum Mapping', icon: GitCompare },
  { to: '/app/coding', label: 'AI Coding Studio', icon: Sparkles },
  { to: '/app/matrix', label: 'Rigor Matrix', icon: FileSpreadsheet },
  { to: '/app/changes', label: 'Content Changes', icon: Layers },
  { to: '/app/differentiation', label: 'Age Differentiation', icon: Users },
  { to: '/app/validation', label: 'Validation Studio', icon: CheckSquare },
  { to: '/app/findings', label: 'Findings & Insights', icon: BookOpen },
  { to: '/app/evidence', label: 'Evidence Library', icon: FileCheck2 },
  { to: '/app/methodology', label: 'Methodology & Audit', icon: ShieldCheck },
  { to: '/app/report', label: 'Final Report', icon: FileText },
  { to: '/app/presentation', label: 'Executive Readout', icon: MonitorPlay },
];

export function AppShell() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const project = useRigorStore((s) => s.project);
  const documents = useRigorStore((s) => s.documents);
  const codingRecords = useRigorStore((s) => s.codingRecords);
  const evidence = useRigorStore((s) => s.evidence);
  const validationRecords = useRigorStore((s) => s.validationRecords);
  const constructs = useRigorStore((s) => s.constructs);
  const unitMatches = useRigorStore((s) => s.unitMatches);
  const introDismissed = useRigorStore((s) => s.introDismissed);
  const setIntroModalOpen = useRigorStore((s) => s.setIntroModalOpen);
  const resetDemo = useRigorStore((s) => s.resetDemo);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!introDismissed) {
      setIntroModalOpen(true);
    }
  }, [introDismissed, setIntroModalOpen]);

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

  const currentNav = NAV_ITEMS.find((n) => location.pathname.startsWith(n.to)) ?? NAV_ITEMS[0];

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-[#F6F5F0] border-r border-[#E5E3DC]">
      <div>
        <div className="flex items-center justify-between border-b border-[#E5E3DC] px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-[#202C35] hover:opacity-80">
            <span className="inline-block h-2.5 w-2.5 bg-[#202C35]" aria-hidden="true" />
            <span className="font-serif-editorial text-lg tracking-tight">RigorLens</span>
          </Link>
          <span className="font-mono-data text-[10px] uppercase tracking-wider text-[#737A78]">
            Demo
          </span>
        </div>

        <nav aria-label="Research Workspaces" className="space-y-0.5 px-2.5 py-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 text-xs font-medium transition-colors rounded-sm ${
                    isActive
                      ? 'bg-[#202C35] text-white'
                      : 'text-[#202C35] hover:bg-[#EFEEE8]'
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#E5E3DC] p-3 space-y-2">
        <button
          type="button"
          onClick={() => setResetConfirmOpen(true)}
          className="flex w-full items-center justify-center gap-1.5 border border-[#E5E3DC] bg-white px-3 py-1.5 text-[11px] font-medium text-[#202C35] hover:bg-[#EFEEE8]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset demo data
        </button>
        <Link
          to="/"
          className="block text-center text-[11px] text-[#737A78] hover:text-[#202C35] hover:underline"
        >
          ← Back to landing page
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F6F5F0] text-[#202C35] flex">
      {/* Desktop / Laptop persistent sidebar */}
      <aside className="hidden lg:block lg:w-56 xl:w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile / Tablet drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#202C35]/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-64 max-w-[82vw] h-full bg-[#F6F5F0]">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3.5 p-1 text-[#737A78] hover:text-[#202C35]"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 border-b border-[#E5E3DC] bg-white/95 backdrop-blur-[2px]">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="border border-[#E5E3DC] p-1.5 text-[#202C35] hover:bg-[#F6F5F0] lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-mono-data text-[#737A78]">
                  <span className="truncate">Acelero RRTS Review (Illustrative)</span>
                  <span>/</span>
                  <span className="text-[#202C35] font-medium truncate">{currentNav.label}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 border border-[#DDD0B0] bg-[#F6F1E4] px-2.5 py-1 font-mono-data text-[10px] font-medium text-[#745B29]">
                DEMO DATA — NOT ACTUAL FINDINGS
              </span>
              <span className="hidden sm:inline-flex items-center border border-[#E5E3DC] bg-[#F6F5F0] px-2 py-1 font-mono-data text-[10px] text-[#202C35]">
                {project.frameworkVersion}
              </span>
              <button
                type="button"
                onClick={() => setIntroModalOpen(true)}
                className="inline-flex items-center gap-1 border border-[#E5E3DC] bg-white px-2 py-1 text-xs text-[#202C35] hover:bg-[#F6F5F0]"
                title="Open 3-step demo guide"
                aria-label="Open demo help guide"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Guide</span>
              </button>
              <div
                className="hidden sm:flex items-center gap-1.5 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1 text-xs text-[#202C35]"
                title="Illustrative Reviewer Profile"
              >
                <User className="h-3.5 w-3.5 text-[#737A78]" />
                <span>Lead Reviewer (Demo)</span>
              </div>
            </div>
          </div>

          {/* Persistent Project Status Strip */}
          <div className="grid grid-cols-2 gap-px border-t border-[#E5E3DC] bg-[#E5E3DC] sm:grid-cols-5">
            <div className="bg-[#F6F5F0] px-3 py-1.5">
              <span className="block font-mono-data text-[10px] uppercase text-[#737A78]">Framework</span>
              <span className="text-xs font-medium text-[#202C35] truncate block">{metrics.frameworkStatus}</span>
            </div>
            <div className="bg-[#F6F5F0] px-3 py-1.5">
              <span className="block font-mono-data text-[10px] uppercase text-[#737A78]">Corpus coverage</span>
              <span className="font-mono-data text-xs font-medium text-[#202C35]">
                {metrics.reviewedDocsCount}/{metrics.sourceMaterialsCount} ({metrics.corpusCoveragePct}%)
              </span>
            </div>
            <div className="bg-[#F6F5F0] px-3 py-1.5">
              <span className="block font-mono-data text-[10px] uppercase text-[#737A78]">Coding progress</span>
              <span className="font-mono-data text-xs font-medium text-[#202C35]">
                {metrics.approvedCodingCount}/{metrics.totalCodingCount} ({metrics.codingProgressPct}%)
              </span>
            </div>
            <div className="bg-[#F6F5F0] px-3 py-1.5">
              <span className="block font-mono-data text-[10px] uppercase text-[#737A78]">Validation</span>
              <span className="font-mono-data text-xs font-medium text-[#202C35]">
                {metrics.validationCoveragePct}% coded · {metrics.validationAgreementPct}% agree
              </span>
            </div>
            <div className="col-span-2 bg-[#F6F5F0] px-3 py-1.5 sm:col-span-1">
              <span className="block font-mono-data text-[10px] uppercase text-[#737A78]">Evidence coverage</span>
              <span className="font-mono-data text-xs font-medium text-[#202C35]">
                {metrics.ratingsWithEvidenceCount}/{metrics.totalCodingCount} ({metrics.evidenceCoveragePct}%)
              </span>
            </div>
          </div>
        </header>

        {/* Active Workspace */}
        <main className="flex-1 px-4 py-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>

        <AppFooter />
      </div>

      <IntroGuideModal />
      <ConfirmDialog
        open={resetConfirmOpen}
        title="Reset demonstration dataset?"
        description="This restores all framework edits, coding ratings, validation submissions, annotations, and report edits back to the deterministic illustrative seed state."
        confirmLabel="Restore seed data"
        onConfirm={() => {
          resetDemo();
          setResetConfirmOpen(false);
        }}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
}
