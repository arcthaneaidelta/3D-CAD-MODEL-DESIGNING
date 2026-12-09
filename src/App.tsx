import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { DemoProvider } from './context/DemoContext';
import { Loader } from './components/common/Loader';
import { Toast } from './components/common/Toast';

// Public pages
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { WorldOfSheffieldPage } from './pages/public/WorldOfSheffieldPage';
import { CollectionsPage } from './pages/public/CollectionsPage';
import { CollectionDetailPage } from './pages/public/CollectionDetailPage';
import { ProfessionalProgramPage } from './pages/public/ProfessionalProgramPage';
import { MembershipPage } from './pages/public/MembershipPage';
import { ApplyPage } from './pages/public/ApplyPage';
import { DesignersScribePage } from './pages/public/DesignersScribePage';
import { EducationPage } from './pages/public/EducationPage';
import { EducationDetailPage } from './pages/public/EducationDetailPage';
import { ContactPage } from './pages/public/ContactPage';
import { LoginPage } from './pages/public/LoginPage';

// Portal pages
import { PortalDashboardPage } from './pages/portal/PortalDashboardPage';
import { PortalProfilePage } from './pages/portal/PortalProfilePage';
import { PortalCollectionsPage } from './pages/portal/PortalCollectionsPage';
import { PortalArtworkDetailPage } from './pages/portal/PortalArtworkDetailPage';
import { PortalSavedArtworkPage } from './pages/portal/PortalSavedArtworkPage';
import { PortalProjectsPage } from './pages/portal/PortalProjectsPage';
import { PortalProjectDetailPage } from './pages/portal/PortalProjectDetailPage';
import { PortalResourcesPage } from './pages/portal/PortalResourcesPage';
import { PortalPricingPage } from './pages/portal/PortalPricingPage';
import { PortalEducationPage } from './pages/portal/PortalEducationPage';
import { PortalAnnouncementsPage } from './pages/portal/PortalAnnouncementsPage';
import { PortalOrdersPage } from './pages/portal/PortalOrdersPage';
import { PortalSupportPage } from './pages/portal/PortalSupportPage';

// Demo Admin pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminApplicationsPage } from './pages/admin/AdminApplicationsPage';
import { AdminMembersPage } from './pages/admin/AdminMembersPage';
import { AdminResourcesPage } from './pages/admin/AdminResourcesPage';
import { AdminArchitecturePage } from './pages/admin/AdminArchitecturePage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <DemoProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Loader />
        <Toast />
        <Routes>
          {/* Public Website Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/world-of-sheffield" element={<WorldOfSheffieldPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:slug" element={<CollectionDetailPage />} />
          <Route path="/professional-program" element={<ProfessionalProgramPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/apply" element={<ApplyPage />} />
          <Route path="/designers-scribe" element={<DesignersScribePage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/education/:slug" element={<EducationDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Private Professional Portal Routes */}
          <Route path="/portal" element={<PortalDashboardPage />} />
          <Route path="/portal/profile" element={<PortalProfilePage />} />
          <Route path="/portal/collections" element={<PortalCollectionsPage />} />
          <Route path="/portal/artwork/:id" element={<PortalArtworkDetailPage />} />
          <Route path="/portal/saved-artwork" element={<PortalSavedArtworkPage />} />
          <Route path="/portal/projects" element={<PortalProjectsPage />} />
          <Route path="/portal/projects/:id" element={<PortalProjectDetailPage />} />
          <Route path="/portal/resources" element={<PortalResourcesPage />} />
          <Route path="/portal/pricing" element={<PortalPricingPage />} />
          <Route path="/portal/education" element={<PortalEducationPage />} />
          <Route path="/portal/announcements" element={<PortalAnnouncementsPage />} />
          <Route path="/portal/orders" element={<PortalOrdersPage />} />
          <Route path="/portal/support" element={<PortalSupportPage />} />

          {/* Demonstration Administration Routes */}
          <Route path="/demo-admin" element={<AdminDashboardPage />} />
          <Route path="/demo-admin/applications" element={<AdminApplicationsPage />} />
          <Route path="/demo-admin/members" element={<AdminMembersPage />} />
          <Route path="/demo-admin/resources" element={<AdminResourcesPage />} />
          <Route path="/demo-admin/architecture" element={<AdminArchitecturePage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DemoProvider>
  );
};

export default App;
