import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoadingScreen } from './components/common/LoadingScreen';
import { PublicLayout } from './layouts/PublicLayout';
import { EmployerLayout } from './layouts/EmployerLayout';
import { AdminLayout } from './layouts/AdminLayout';

import { HomePage } from './pages/Home/HomePage';
import { JobsPage } from './pages/Jobs/JobsPage';
import { JobDetailsPage } from './pages/JobDetails/JobDetailsPage';
import { ApplicationPage } from './pages/Application/ApplicationPage';
import { ForEmployersPage } from './pages/Employers/ForEmployersPage';
import { EmployerRegisterPage } from './pages/Employers/EmployerRegisterPage';
import { EmployerVerificationPage } from './pages/Employers/EmployerVerificationPage';
import { EmployerDashboardPage } from './pages/EmployerDashboard/EmployerDashboardPage';
import { CreateJobPage } from './pages/EmployerDashboard/CreateJobPage';
import { BillingPage } from './pages/EmployerDashboard/BillingPage';
import { AdminOverviewPage } from './pages/AdminDashboard/AdminOverviewPage';
import { AdminEmployersPage } from './pages/AdminDashboard/AdminEmployersPage';
import { AdminJobsPage } from './pages/AdminDashboard/AdminJobsPage';
import { AdminApplicationsPage } from './pages/AdminDashboard/AdminApplicationsPage';
import { AboutPage } from './pages/About/AboutPage';
import { FAQPage } from './pages/FAQ/FAQPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { LegalPage } from './pages/Legal/LegalPage';

export function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <BrowserRouter>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:slug" element={<JobDetailsPage />} />
          <Route path="/apply/:slug" element={<ApplicationPage />} />
          <Route path="/for-employers" element={<ForEmployersPage />} />
          <Route path="/employer/register" element={<EmployerRegisterPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/legal/privacy"
            element={
              <LegalPage
                title="Privacy Policy"
                subtitle="How EUROBRIDGE handles candidate and employer data in this demonstration."
              />
            }
          />
          <Route
            path="/legal/terms"
            element={
              <LegalPage
                title="Terms & Conditions"
                subtitle="Illustrative marketplace terms for candidates and employers."
              />
            }
          />
          <Route
            path="/legal/cookies"
            element={
              <LegalPage
                title="Cookie Policy"
                subtitle="Information about local storage and cookie preferences."
              />
            }
          />
        </Route>

        {/* Employer Workspace Routes */}
        <Route path="/employer" element={<EmployerLayout />}>
          <Route path="dashboard" element={<EmployerDashboardPage />} />
          <Route path="jobs/new" element={<CreateJobPage />} />
          <Route path="verification" element={<EmployerVerificationPage />} />
          <Route path="billing" element={<BillingPage />} />
        </Route>

        {/* Admin Moderation Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="employers" element={<AdminEmployersPage />} />
          <Route path="jobs" element={<AdminJobsPage />} />
          <Route path="applications" element={<AdminApplicationsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
