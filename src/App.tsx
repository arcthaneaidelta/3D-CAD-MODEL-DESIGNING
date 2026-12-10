import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StrideProvider } from './context/StrideContext';
import { ToastContainer } from './components/ui/ToastContainer';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { MarketingLayout } from './components/marketing/MarketingLayout';
import { HomePage } from './pages/marketing/HomePage';
import {
  FeaturesPage,
  PerformancePage,
  AthletesMarketingPage,
  TeamsMarketingPage,
  AboutPage,
  ContactPage,
} from './pages/marketing/MarketingPages';
import { LoginPage } from './pages/marketing/AuthPages';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/app/DashboardPage';
import { TeamPage } from './pages/app/TeamPage';
import { AthletesPage } from './pages/athletes/AthletesPage';
import { AthleteProfilePage } from './pages/athletes/AthleteProfilePage';
import { FitnessPage } from './pages/analytics/FitnessPage';
import { StrengthPage } from './pages/analytics/StrengthPage';
import { EndurancePage } from './pages/analytics/EndurancePage';
import { RecoveryPage } from './pages/analytics/RecoveryPage';
import { AnalyticsPage } from './pages/analytics/AnalyticsPage';
import { InsightsPage } from './pages/analytics/InsightsPage';
import { GoalsPage } from './pages/app/GoalsPage';
import { WorkoutsPage } from './pages/app/WorkoutsPage';
import { WearablesPage } from './pages/app/WearablesPage';
import { ReportsPage } from './pages/app/ReportsPage';
import { TeamFeedPage } from './pages/app/TeamFeedPage';
import { SettingsPage } from './pages/settings/SettingsPage';

export function App() {
  const [loadingDone, setLoadingDone] = useState(false);

  return (
    <StrideProvider>
      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}
      <BrowserRouter>
        <Routes>
          {/* Public Marketing Website */}
          <Route element={<MarketingLayout transparentHero />}>
            <Route path="/" element={<HomePage />} />
          </Route>
          <Route element={<MarketingLayout />}>
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/performance" element={<PerformancePage />} />
            <Route path="/athletes" element={<AthletesMarketingPage />} />
            <Route path="/teams" element={<TeamsMarketingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Auth / Demo Entry */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<LoginPage isSignup />} />

          {/* Interactive Application */}
          <Route path="/app" element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="team" element={<TeamPage />} />
            <Route path="athletes" element={<AthletesPage />} />
            <Route path="athletes/:id" element={<AthleteProfilePage />} />
            <Route path="fitness" element={<FitnessPage />} />
            <Route path="strength" element={<StrengthPage />} />
            <Route path="endurance" element={<EndurancePage />} />
            <Route path="recovery" element={<RecoveryPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="goals" element={<GoalsPage />} />
            <Route path="workouts" element={<WorkoutsPage />} />
            <Route path="wearables" element={<WearablesPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="team-feed" element={<TeamFeedPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </StrideProvider>
  );
}

export default App;
