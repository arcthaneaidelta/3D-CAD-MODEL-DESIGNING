import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Briefcase,
  FileText,
  LogOut,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { useAppStore } from '../store/useAppStore';

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { resetDemoData, employers, jobs } = useAppStore();

  const pendingEmployers = employers.filter(
    (e) => e.verificationStatus === 'Pending Review'
  ).length;
  const pendingJobs = jobs.filter((j) => j.status === 'Pending Review').length;

  const handleReset = () => {
    if (window.confirm('Reset all demo data to the original seeded state?')) {
      resetDemoData();
    }
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#24483F] text-white'
        : 'text-[#292D2A] hover:bg-[#F7F6F1]'
    }`;

  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-5">
      <div>
        <Link to="/" className="block mb-8">
          <Logo variant="dark" />
        </Link>

        <div className="mb-6 p-3 rounded-xl bg-[#24483F] text-[#F7F6F1]">
          <p className="text-[11px] uppercase tracking-wider text-[#DCCCB4] font-semibold">
            Administration
          </p>
          <p className="text-sm font-semibold mt-0.5">Marketplace Moderation</p>
        </div>

        <nav className="space-y-1.5">
          <NavLink
            to="/admin"
            end
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <span className="inline-flex items-center gap-3">
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </span>
          </NavLink>
          <NavLink
            to="/admin/employers"
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <span className="inline-flex items-center gap-3">
              <Building2 className="w-4 h-4" />
              <span>Employer KYB</span>
            </span>
            {pendingEmployers > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#B48A4D] text-white">
                {pendingEmployers}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/admin/jobs"
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <span className="inline-flex items-center gap-3">
              <Briefcase className="w-4 h-4" />
              <span>Job Moderation</span>
            </span>
            {pendingJobs > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#B48A4D] text-white">
                {pendingJobs}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/admin/applications"
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <span className="inline-flex items-center gap-3">
              <FileText className="w-4 h-4" />
              <span>Applications</span>
            </span>
          </NavLink>
        </nav>
      </div>

      <div className="pt-6 border-t border-[#E8E6DE] space-y-2">
        <button
          type="button"
          onClick={handleReset}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#292D2A] border border-[#E8E6DE] hover:bg-[#F7F6F1]"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#747A74]" />
          <span>Reset Demo Data</span>
        </button>
        <Link
          to="/employer/dashboard"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#747A74] hover:bg-[#F7F6F1] hover:text-[#292D2A]"
        >
          <span>Switch to Employer Demo →</span>
        </Link>
        <Link
          to="/"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#AD625B] hover:bg-[#AD625B]/10"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Admin Demo</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F6F1] text-[#292D2A] flex">
      <aside className="hidden lg:block w-64 shrink-0 bg-white border-r border-[#E8E6DE] sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 max-w-full bg-white h-full shadow-xl z-10">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg border border-[#E8E6DE]"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E8E6DE] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#E8E6DE]"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#747A74]">
              Admin Moderation Console
            </span>
          </div>
          <LanguageSelector />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
