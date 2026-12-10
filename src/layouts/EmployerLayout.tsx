import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  ShieldCheck,
  CreditCard,
  LogOut,
  Menu,
  X,
  Bell,
} from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { useAppStore } from '../store/useAppStore';

export const EmployerLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { employers, activeEmployerId, notifications } = useAppStore();
  const activeEmployer =
    employers.find((e) => e.id === activeEmployerId) || employers[0];
  const unreadCount = notifications.filter((n) => !n.read).length;

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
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

        <div className="mb-6 p-3 rounded-xl bg-[#F7F6F1] border border-[#E8E6DE]">
          <p className="text-[11px] uppercase tracking-wider text-[#747A74] font-semibold">
            Employer Workspace
          </p>
          <p className="text-sm font-semibold text-[#292D2A] truncate mt-0.5">
            {activeEmployer?.legalName}
          </p>
          <span
            className={`inline-block mt-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full ${
              activeEmployer?.verificationStatus === 'Verified'
                ? 'bg-[#47765C]/15 text-[#47765C]'
                : activeEmployer?.verificationStatus === 'Rejected'
                ? 'bg-[#AD625B]/15 text-[#AD625B]'
                : 'bg-[#B48A4D]/15 text-[#B48A4D]'
            }`}
          >
            {activeEmployer?.verificationStatus}
          </span>
        </div>

        <nav className="space-y-1.5">
          <NavLink
            to="/employer/dashboard"
            end
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview & Listings</span>
          </NavLink>
          <NavLink
            to="/employer/jobs/new"
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Job Listing</span>
          </NavLink>
          <NavLink
            to="/employer/verification"
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Company Verification</span>
          </NavLink>
          <NavLink
            to="/employer/billing"
            onClick={() => setSidebarOpen(false)}
            className={navClass}
          >
            <CreditCard className="w-4 h-4" />
            <span>Packages & Billing</span>
          </NavLink>
        </nav>
      </div>

      <div className="pt-6 border-t border-[#E8E6DE] space-y-2">
        <Link
          to="/admin"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#747A74] hover:bg-[#F7F6F1] hover:text-[#292D2A]"
        >
          <span>Switch to Admin Demo →</span>
        </Link>
        <Link
          to="/"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#AD625B] hover:bg-[#AD625B]/10"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Employer Demo</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F6F1] text-[#292D2A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white border-r border-[#E8E6DE] sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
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

      {/* Main Content */}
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
              Employer Portal (Demo)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <div className="relative p-2 rounded-lg border border-[#E8E6DE] text-[#292D2A]">
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B87962] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
