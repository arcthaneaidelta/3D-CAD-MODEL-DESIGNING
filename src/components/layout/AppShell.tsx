import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Building2,
  ChevronDown,
  FileSpreadsheet,
  FileText,
  FolderArchive,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AppShell: React.FC = () => {
  const {
    currentUser,
    companies,
    selectedCompany,
    setSelectedCompanyId,
    activity,
    logout,
  } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  if (!currentUser) return null;

  const isAdmin = currentUser.role === 'admin';

  const adminNav = [
    { to: '/app', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/app/companies', label: 'Companies', icon: Building2 },
    { to: '/app/reports', label: 'Financial reports', icon: FileText },
    { to: '/app/saved-reports', label: 'Saved reports', icon: FolderArchive },
    { to: '/app/imports', label: 'Data imports', icon: FileSpreadsheet },
    { to: '/app/ai-insights', label: 'AI insights', icon: Sparkles },
    { to: '/app/users', label: 'User management', icon: Users },
    { to: '/app/security', label: 'Data protection', icon: ShieldCheck },
    { to: '/app/settings', label: 'Settings', icon: Settings },
  ];

  const clientNav = [
    { to: '/app', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/app/reports', label: 'My reports', icon: FileText },
    { to: '/app/saved-reports', label: 'Saved reports', icon: FolderArchive },
    { to: '/app/ai-insights', label: 'AI insights', icon: Sparkles },
    { to: '/app/settings', label: 'Account settings', icon: Settings },
  ];

  const navItems = isAdmin ? adminNav : clientNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getBreadcrumb = () => {
    const match = navItems.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
    );
    return match?.label ?? 'Workspace';
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between bg-[#FFFDF9] border-r border-[#DDE1D9] text-[#252B28]">
      <div>
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#DDE1D9]">
          <Link to="/" className="font-serif-display text-2xl text-[#29463C] tracking-wide">
            Finsario
          </Link>
          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-[5px] bg-[#ECEDE6] text-[#777D75] font-semibold">
            Demo
          </span>
        </div>

        <nav className="p-3 space-y-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-[7px] text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#29463C] text-[#FFFDF9]'
                      : 'text-[#252B28] hover:bg-[#ECEDE6]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-[#DDE1D9] space-y-2">
        <div className="px-3 py-2 rounded-[7px] bg-[#F6F5F0]">
          <p className="text-xs font-semibold text-[#252B28] truncate">{currentUser.name}</p>
          <p className="text-[11px] text-[#777D75] capitalize">{currentUser.role} account</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[7px] text-xs font-medium text-[#777D75] hover:text-[#252B28] hover:bg-[#ECEDE6] transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#252B28] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 no-print">
        <div className="fixed top-0 bottom-0 left-0 w-[248px]">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden no-print">
          <div
            className="fixed inset-0 bg-[#252B28]/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed top-0 bottom-0 left-0 w-64 z-10 shadow-xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 p-1.5 rounded-[7px] text-[#777D75] hover:text-[#252B28]"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-[#FFFDF9] border-b border-[#DDE1D9] px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-[7px] hover:bg-[#ECEDE6]"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-[#777D75]">
              <span>Finsario</span>
              <span>/</span>
              <span className="font-semibold text-[#252B28]">{getBreadcrumb()}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Company Selector */}
            {isAdmin ? (
              <div className="relative">
                <select
                  aria-label="Select company"
                  value={selectedCompany.id}
                  onChange={(e) => setSelectedCompanyId(e.target.value)}
                  className="appearance-none bg-[#F6F5F0] border border-[#DDE1D9] rounded-[7px] pl-3 pr-8 py-1.5 text-xs sm:text-sm font-medium text-[#252B28] focus:outline-none focus:border-[#29463C] cursor-pointer"
                >
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#777D75] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            ) : (
              <div className="px-3 py-1.5 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] text-xs sm:text-sm font-medium text-[#252B28]">
                {selectedCompany.name}
              </div>
            )}

            <span className="hidden md:inline-block px-2.5 py-1.5 rounded-[7px] bg-[#ECEDE6] text-xs font-mono-num text-[#29463C]">
              {selectedCompany.reportingPeriod}
            </span>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 rounded-[7px] hover:bg-[#ECEDE6] text-[#777D75] hover:text-[#252B28] relative cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#B18B5E] absolute top-1.5 right-1.5" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] shadow-lg p-3 z-40">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#DDE1D9]">
                    <span className="text-xs font-semibold">Recent Activity</span>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-[11px] text-[#777D75] hover:text-[#252B28]"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {activity.slice(0, 4).map((act) => (
                      <div key={act.id} className="text-xs">
                        <p className="text-[#252B28]">{act.message}</p>
                        <p className="text-[11px] text-[#777D75]">{act.timestamp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
