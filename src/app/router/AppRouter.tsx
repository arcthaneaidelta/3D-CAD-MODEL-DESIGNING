import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../layout/AppShell';

const LandingPage = lazy(() => import('../../pages/landing/LandingPage'));
const OverviewPage = lazy(() => import('../../pages/overview/OverviewPage'));
const FrameworkPage = lazy(() => import('../../pages/framework/FrameworkPage'));
const LibraryPage = lazy(() => import('../../pages/library/LibraryPage'));
const MappingPage = lazy(() => import('../../pages/mapping/MappingPage'));
const CodingStudioPage = lazy(() => import('../../pages/coding/CodingStudioPage'));
const RigorMatrixPage = lazy(() => import('../../pages/matrix/RigorMatrixPage'));
const ContentChangesPage = lazy(() => import('../../pages/changes/ContentChangesPage'));
const DifferentiationPage = lazy(() => import('../../pages/differentiation/DifferentiationPage'));
const ValidationPage = lazy(() => import('../../pages/validation/ValidationPage'));
const EvidenceLibraryPage = lazy(() => import('../../pages/evidence/EvidenceLibraryPage'));
const FindingsPage = lazy(() => import('../../pages/findings/FindingsPage'));
const MethodologyPage = lazy(() => import('../../pages/methodology/MethodologyPage'));
const ReportStudioPage = lazy(() => import('../../pages/report/ReportStudioPage'));
const PresentationPage = lazy(() => import('../../pages/presentation/PresentationPage'));

function WorkspaceSkeleton() {
  return (
    <div className="space-y-4 py-8" aria-label="Loading workspace">
      <div className="h-7 w-56 bg-[#EFEEE8] animate-pulse" />
      <div className="h-4 w-96 max-w-full bg-[#EFEEE8] animate-pulse" />
      <div className="grid gap-4 pt-4 sm:grid-cols-3">
        <div className="h-28 bg-[#EFEEE8] animate-pulse" />
        <div className="h-28 bg-[#EFEEE8] animate-pulse" />
        <div className="h-28 bg-[#EFEEE8] animate-pulse" />
      </div>
    </div>
  );
}

export function AppRouter() {
  return (
    <HashRouter>
      <Suspense fallback={<WorkspaceSkeleton />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Navigate to="/app/overview" replace />} />
            <Route path="overview" element={<OverviewPage />} />
            <Route path="framework" element={<FrameworkPage />} />
            <Route path="library" element={<LibraryPage />} />
            <Route path="mapping" element={<MappingPage />} />
            <Route path="coding" element={<CodingStudioPage />} />
            <Route path="matrix" element={<RigorMatrixPage />} />
            <Route path="changes" element={<ContentChangesPage />} />
            <Route path="differentiation" element={<DifferentiationPage />} />
            <Route path="validation" element={<ValidationPage />} />
            <Route path="evidence" element={<EvidenceLibraryPage />} />
            <Route path="findings" element={<FindingsPage />} />
            <Route path="methodology" element={<MethodologyPage />} />
            <Route path="report" element={<ReportStudioPage />} />
            <Route path="presentation" element={<PresentationPage />} />
            <Route path="*" element={<Navigate to="/app/overview" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
