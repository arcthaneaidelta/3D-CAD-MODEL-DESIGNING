import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { LoadingScreen } from './components/LoadingScreen';
import { ToastContainer } from './components/notifications/ToastContainer';
import { AppProvider, useApp } from './context/AppContext';
import { AdminDashboard } from './pages/AdminDashboard';
import { AIInsightsPage } from './pages/AIInsightsPage';
import { ClientDashboard } from './pages/ClientDashboard';
import { CompaniesPage } from './pages/CompaniesPage';
import { DataImportsPage } from './pages/DataImportsPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { PasswordResetPage } from './pages/PasswordResetPage';
import { ReportsPage } from './pages/ReportsPage';
import { SavedReportsPage } from './pages/SavedReportsPage';
import { SecurityPage } from './pages/SecurityPage';
import { SettingsPage } from './pages/SettingsPage';
import { UserManagementPage } from './pages/UserManagementPage';

const ProtectedRoutes: React.FC = () => {
  const { currentUser } = useApp();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return <AppShell />;
};

const RoleDashboard: React.FC = () => {
  const { currentUser } = useApp();
  return currentUser?.role === 'admin' ? <AdminDashboard /> : <ClientDashboard />;
};

const AdminOnly: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useApp();
  if (currentUser?.role !== 'admin') {
    return <Navigate to="/app" replace />;
  }
  return <>{children}</>;
};

export function App() {
  const [loadingDone, setLoadingDone] = useState(false);

  return (
    <AppProvider>
      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<PasswordResetPage />} />

          <Route path="/app" element={<ProtectedRoutes />}>
            <Route index element={<RoleDashboard />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="saved-reports" element={<SavedReportsPage />} />
            <Route path="ai-insights" element={<AIInsightsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route
              path="companies"
              element={
                <AdminOnly>
                  <CompaniesPage />
                </AdminOnly>
              }
            />
            <Route
              path="imports"
              element={
                <AdminOnly>
                  <DataImportsPage />
                </AdminOnly>
              }
            />
            <Route
              path="users"
              element={
                <AdminOnly>
                  <UserManagementPage />
                </AdminOnly>
              }
            />
            <Route
              path="security"
              element={
                <AdminOnly>
                  <SecurityPage />
                </AdminOnly>
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </AppProvider>
  );
}

export default App;
