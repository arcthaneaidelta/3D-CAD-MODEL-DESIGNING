import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Bookmark,
  BookOpen,
  FileText,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Percent,
  Shield,
  User,
  X
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { Button } from '../common/Button';

const NAV_ITEMS = [
  { label: 'Overview', to: '/portal', icon: LayoutGrid, end: true },
  { label: 'Collections', to: '/portal/collections', icon: BookOpen },
  { label: 'Saved Artwork', to: '/portal/saved-artwork', icon: Bookmark },
  { label: 'Projects', to: '/portal/projects', icon: FolderKanban },
  { label: 'Resources', to: '/portal/resources', icon: FileText },
  { label: 'Trade Privileges', to: '/portal/pricing', icon: Percent },
  { label: 'Education', to: '/portal/education', icon: GraduationCap },
  { label: 'Orders', to: '/portal/orders', icon: Package },
  { label: 'Support', to: '/portal/support', icon: HelpCircle }
];

export const PortalLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, unreadNotificationCount, logout, loginAsApproved } = useDemo();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  // If not signed in, offer instant demo sign-in or redirect
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-porcelain flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-gallery border border-limestone p-8 sm:p-10 text-center space-y-6">
          <p className="editorial-label-bronze">PRIVATE PROFESSIONAL PORTAL</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Member Sign-In Required
          </h1>
          <p className="font-sans text-sm text-stone leading-relaxed">
            This private workspace is reserved for approved Sheffield Design Associates members.
            Sign in with a demonstration account to explore the portal.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button
              variant="primary"
              onClick={() => {
                loginAsApproved();
              }}
            >
              Enter as Alexandra Morgan (Approved)
            </Button>
            <Button to="/login" variant="secondary">
              Go to Login Page
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Pending or Suspended member state
  if (currentUser.status !== 'approved') {
    const isSuspended = currentUser.status === 'suspended';
    return (
      <div className="min-h-screen bg-porcelain flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-gallery border border-limestone p-8 sm:p-12 space-y-6">
          <p className="editorial-label-bronze">
            {isSuspended ? 'ACCOUNT SUSPENDED' : 'APPLICATION PENDING REVIEW'}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
            {isSuspended
              ? 'Your professional portal access is currently suspended.'
              : `Thank you, ${currentUser.firstName}. Your membership is under review.`}
          </h1>
          <p className="font-sans text-sm text-stone leading-relaxed">
            {isSuspended
              ? 'This demonstration state illustrates how a suspended member is prevented from entering the approved professional workspace until reinstated by administration.'
              : 'Your professional credentials for ' +
                currentUser.company +
                ' are awaiting administrative approval. Once approved, full access to collections, trade privileges, and project workspaces will be activated.'}
          </p>
          <div className="bg-porcelain border border-limestone p-4 text-xs text-stone space-y-1">
            <p>
              <strong className="text-charcoal">Account:</strong> {currentUser.firstName}{' '}
              {currentUser.lastName} ({currentUser.email})
            </p>
            <p>
              <strong className="text-charcoal">Status:</strong>{' '}
              <span className="uppercase tracking-wider text-bronze font-medium">
                {currentUser.status}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/demo-admin/applications" variant="primary">
              Approve / Manage in Demo Admin
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                loginAsApproved();
              }}
            >
              Switch to Approved Member
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const initials = `${currentUser.firstName[0] ?? 'A'}${currentUser.lastName[0] ?? 'M'}`;

  const SidebarContent = (
    <div className="h-full flex flex-col bg-ivory border-r border-limestone">
      <div className="px-6 h-20 flex items-center justify-between border-b border-limestone">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-serif text-xl tracking-[0.22em] text-charcoal">SHEFFIELD</span>
          <span className="font-sans text-[8px] uppercase tracking-[0.28em] text-stone mt-1">
            PROFESSIONAL PORTAL
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close portal menu"
          className="lg:hidden p-1.5 text-stone hover:text-charcoal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Portal navigation" className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 text-[13px] transition-colors ${
                  isActive
                    ? 'bg-olive text-porcelain font-medium'
                    : 'text-charcoal/80 hover:bg-porcelain hover:text-charcoal'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div className="pt-4 mt-4 border-t border-limestone space-y-1">
          <NavLink
            to="/portal/announcements"
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) =>
              `flex items-center justify-between px-3.5 py-2.5 text-[13px] transition-colors ${
                isActive
                  ? 'bg-olive text-porcelain font-medium'
                  : 'text-charcoal/80 hover:bg-porcelain hover:text-charcoal'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Bell className="w-4 h-4 shrink-0" />
              <span>Announcements</span>
            </span>
            {unreadNotificationCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] bg-bronze text-porcelain">
                {unreadNotificationCount}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/portal/profile"
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 text-[13px] transition-colors ${
                isActive
                  ? 'bg-olive text-porcelain font-medium'
                  : 'text-charcoal/80 hover:bg-porcelain hover:text-charcoal'
              }`
            }
          >
            <User className="w-4 h-4 shrink-0" />
            <span>Profile & Account</span>
          </NavLink>
        </div>
      </nav>

      {/* Bottom Member & Utility */}
      <div className="p-4 border-t border-limestone space-y-3 bg-porcelain/60">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-woodland text-porcelain flex items-center justify-center font-serif text-sm tracking-wider shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-charcoal truncate">
              {currentUser.firstName} {currentUser.lastName}
            </p>
            <p className="text-[11px] text-stone truncate">{currentUser.company}</p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-limestone/80 text-[11px]">
          <Link
            to="/demo-admin"
            className="inline-flex items-center gap-1.5 text-bronze hover:text-charcoal"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Demo Admin</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-stone hover:text-charcoal"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-porcelain text-charcoal flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-charcoal/50"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="w-72 h-full" onClick={(e) => e.stopPropagation()}>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 sm:h-20 bg-porcelain/95 backdrop-blur-sm border-b border-limestone px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open portal navigation"
              className="lg:hidden p-2 -ml-2 text-charcoal"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive font-medium">
                APPROVED PROFESSIONAL MEMBER · {currentUser.tradeDiscount}% TRADE PRIVILEGE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden md:inline-block font-sans text-[11px] uppercase tracking-[0.16em] text-stone hover:text-charcoal"
            >
              Public Website
            </Link>
            <Link
              to="/portal/announcements"
              aria-label="Notifications"
              className="relative p-2 text-charcoal/80 hover:text-charcoal"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-bronze" />
              )}
            </Link>
            <Link
              to="/portal/profile"
              className="w-8 h-8 bg-woodland text-porcelain flex items-center justify-center font-serif text-xs tracking-wider"
              title="Professional Profile"
            >
              {initials}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
