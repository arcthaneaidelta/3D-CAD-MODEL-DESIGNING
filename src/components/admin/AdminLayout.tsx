import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ClipboardList,
  Cpu,
  FileText,
  LayoutDashboard,
  Menu,
  RotateCcw,
  Users,
  X
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

const ADMIN_NAV = [
  { label: 'Admin Overview', to: '/demo-admin', icon: LayoutDashboard, end: true },
  { label: 'Applications', to: '/demo-admin/applications', icon: ClipboardList },
  { label: 'Members', to: '/demo-admin/members', icon: Users },
  { label: 'Resources', to: '/demo-admin/resources', icon: FileText },
  { label: 'Production Architecture', to: '/demo-admin/architecture', icon: Cpu }
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { resetDemoData, applications } = useDemo();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pendingCount = applications.filter((a) => a.status === 'pending').length;

  const Sidebar = (
    <div className="h-full flex flex-col bg-woodland text-porcelain">
      <div className="px-6 h-20 flex items-center justify-between border-b border-porcelain/15">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-serif text-xl tracking-[0.22em]">SHEFFIELD</span>
          <span className="font-sans text-[8px] uppercase tracking-[0.28em] text-bronze mt-1">
            DEMO ADMINISTRATION
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close admin menu"
          className="lg:hidden p-1 text-porcelain/70 hover:text-porcelain"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 text-[13px] transition-colors ${
                  isActive
                    ? 'bg-porcelain text-charcoal font-medium'
                    : 'text-porcelain/80 hover:bg-woodland-deep hover:text-porcelain'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.label === 'Applications' && pendingCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] bg-bronze text-porcelain">
                  {pendingCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-porcelain/15 space-y-3 text-xs">
        <button
          type="button"
          onClick={resetDemoData}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-porcelain/25 text-porcelain/85 hover:bg-woodland-deep transition-colors uppercase tracking-[0.14em] text-[10px]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>
        <div className="flex items-center justify-between pt-1 text-[11px] text-porcelain/70">
          <Link to="/portal" className="hover:text-porcelain">
            Member Portal
          </Link>
          <Link to="/" className="hover:text-porcelain">
            Public Site
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-porcelain text-charcoal flex">
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">{Sidebar}</aside>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-charcoal/50"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="w-72 h-full" onClick={(e) => e.stopPropagation()}>
            {Sidebar}
          </div>
        </div>
      )}

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-porcelain/95 border-b border-limestone px-5 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden p-2 -ml-2"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-stone">
              SHEFFIELD ADMINISTRATOR · DEMONSTRATION ENVIRONMENT
            </p>
          </div>
          <Link
            to="/login"
            className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
          >
            Switch Account
          </Link>
        </header>

        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
