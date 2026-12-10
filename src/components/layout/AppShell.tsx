import React, { useState, useMemo } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Activity,
  Dumbbell,
  Timer,
  HeartPulse,
  BarChart3,
  Sparkles,
  Target,
  CalendarDays,
  MessageSquareHeart,
  FileText,
  Watch,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  ArrowLeftRight,
  ChevronRight,
  Check,
} from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { Logo } from '../ui/Logo';
import { AthleteAvatar } from '../ui/AthleteAvatar';
import type { DateRangeOption } from '../../types/stride';

interface NavItem {
  label: string;
  to: string;
  icon: React.ElementType;
  end?: boolean;
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', to: '/app', icon: LayoutDashboard, end: true },
      { label: 'Team', to: '/app/team', icon: Users },
    ],
  },
  {
    title: 'Performance',
    items: [
      { label: 'Athletes', to: '/app/athletes', icon: UserCheck },
      { label: 'Fitness', to: '/app/fitness', icon: Activity },
      { label: 'Strength', to: '/app/strength', icon: Dumbbell },
      { label: 'Endurance', to: '/app/endurance', icon: Timer },
      { label: 'Recovery', to: '/app/recovery', icon: HeartPulse },
      { label: 'Analytics', to: '/app/analytics', icon: BarChart3 },
      { label: 'Insights', to: '/app/insights', icon: Sparkles },
    ],
  },
  {
    title: 'Management',
    items: [
      { label: 'Goals', to: '/app/goals', icon: Target },
      { label: 'Training', to: '/app/workouts', icon: CalendarDays },
      { label: 'Team feed', to: '/app/team-feed', icon: MessageSquareHeart },
      { label: 'Reports', to: '/app/reports', icon: FileText },
    ],
  },
  {
    title: 'Integrations',
    items: [{ label: 'Wearables', to: '/app/wearables', icon: Watch }],
  },
  {
    title: 'Settings',
    items: [{ label: 'Settings', to: '/app/settings', icon: Settings }],
  },
];

const ROUTE_TITLES: Record<string, string> = {
  '/app': 'Dashboard',
  '/app/team': 'Team Overview',
  '/app/athletes': 'Athlete Directory',
  '/app/fitness': 'Fitness Monitoring',
  '/app/strength': 'Strength Development',
  '/app/endurance': 'Endurance & Work Capacity',
  '/app/recovery': 'Recovery Monitoring',
  '/app/analytics': 'Performance Analytics',
  '/app/insights': 'Performance Insights',
  '/app/goals': 'Goals & Development',
  '/app/workouts': 'Training Sessions',
  '/app/team-feed': 'Team Feed',
  '/app/reports': 'Reports & Exports',
  '/app/wearables': 'Wearable Integrations',
  '/app/settings': 'Settings',
};

export const AppShell: React.FC = () => {
  const {
    role,
    setRole,
    dateRange,
    setDateRange,
    teamName,
    season,
    athletes,
    goals,
    reports,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    addToast,
  } = useStride();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const pageTitle = useMemo(() => {
    if (location.pathname.startsWith('/app/athletes/')) return 'Athlete Profile';
    return ROUTE_TITLES[location.pathname] || 'STRIDE';
  }, [location.pathname]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matchedAthletes = athletes
      .filter((a) => a.name.toLowerCase().includes(q) || a.position.toLowerCase().includes(q))
      .slice(0, 4)
      .map((a) => ({ type: 'Athlete', label: a.name, sub: a.position, to: `/app/athletes/${a.id}` }));

    const matchedGoals = goals
      .filter((g) => g.title.toLowerCase().includes(q) || g.athleteName.toLowerCase().includes(q))
      .slice(0, 2)
      .map((g) => ({ type: 'Goal', label: g.title, sub: g.athleteName, to: '/app/goals' }));

    const matchedReports = reports
      .filter((r) => r.title.toLowerCase().includes(q))
      .slice(0, 2)
      .map((r) => ({ type: 'Report', label: r.title, sub: r.type, to: '/app/reports' }));

    return [...matchedAthletes, ...matchedGoals, ...matchedReports];
  }, [searchQuery, athletes, goals, reports]);

  const handleRoleSwitch = () => {
    const nextRole = role === 'coach' ? 'athlete' : 'coach';
    setRole(nextRole);
    addToast(
      `Switched to ${nextRole === 'coach' ? 'Coach View' : 'Athlete View'}`,
      nextRole === 'coach' ? 'Signed in as Alex Morgan' : 'Signed in as Jordan Bennett (#8)',
      'info'
    );
    navigate('/app');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E7E6E0]">
      <div className="px-5 py-5 border-b border-[#E7E6E0] flex items-center justify-between">
        <button onClick={() => navigate('/')} className="text-left focus:outline-none">
          <Logo variant="dark" size="md" />
        </button>
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#858982] hover:text-[#292D2B]"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Organization / Team Selector */}
      <div className="px-4 py-3 border-b border-[#E7E6E0] bg-[#F5F4EF]/60">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#858982]">
          Organization
        </p>
        <p className="text-sm font-semibold text-[#292D2B] truncate mt-0.5">{teamName}</p>
        <p className="text-xs text-[#858982]">First Team · {season}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Application navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#858982]">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#E7ECE6] text-[#20362F]'
                            : 'text-[#5A5E58] hover:bg-[#F5F4EF] hover:text-[#292D2B]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#20362F]' : 'text-[#858982]'
                            }`}
                          />
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Role Switcher & User Profile */}
      <div className="p-3 border-t border-[#E7E6E0] bg-[#F5F4EF]/50 space-y-2">
        <button
          onClick={handleRoleSwitch}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#E7E6E0] hover:border-[#91A594] text-xs font-medium text-[#20362F] transition-colors"
        >
          <span className="flex items-center gap-2">
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#858982]" />
            <span>Switch to {role === 'coach' ? 'Athlete' : 'Coach'}</span>
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#E7ECE6] text-[10px] font-semibold uppercase">
            {role}
          </span>
        </button>

        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <AthleteAvatar
            name={role === 'coach' ? 'Alex Morgan' : 'Jordan Bennett'}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#292D2B] truncate">
              {role === 'coach' ? 'Alex Morgan' : 'Jordan Bennett'}
            </p>
            <p className="text-[11px] text-[#858982] truncate">
              {role === 'coach' ? 'Performance Coach' : 'Midfielder · #8'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F4EF] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#172923]/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-[248px] flex flex-col min-w-0 pb-20 lg:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-[#F5F4EF]/90 backdrop-blur-md border-b border-[#E7E6E0] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-xl text-[#292D2B] hover:bg-white border border-transparent hover:border-[#E7E6E0]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#858982]">
              <button onClick={() => navigate('/app')} className="hover:text-[#292D2B]">
                STRIDE
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-medium text-[#292D2B] truncate">{pageTitle}</span>
            </div>
            <span className="sm:hidden text-sm font-semibold text-[#292D2B] truncate">
              {pageTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Global Search */}
            <div className="relative hidden md:block w-60 lg:w-72">
              <Search className="w-4 h-4 text-[#858982] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search athletes, goals, reports..."
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-[#E7E6E0] rounded-xl focus:outline-none focus:border-[#20362F] placeholder:text-[#858982]"
              />
              {searchFocused && searchQuery.trim() && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E7E6E0] rounded-xl shadow-lg overflow-hidden z-40">
                  {searchResults.length === 0 ? (
                    <p className="px-4 py-3 text-xs text-[#858982]">No matching records found.</p>
                  ) : (
                    <ul className="divide-y divide-[#E7E6E0]">
                      {searchResults.map((res, idx) => (
                        <li key={idx}>
                          <button
                            onMouseDown={() => {
                              navigate(res.to);
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-[#F5F4EF] flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#292D2B] truncate">{res.label}</p>
                              <p className="text-xs text-[#858982] truncate">{res.sub}</p>
                            </div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#E7ECE6] text-[#20362F]">
                              {res.type}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Date Selector */}
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as DateRangeOption)}
              aria-label="Date range"
              className="hidden sm:block text-xs font-medium bg-white border border-[#E7E6E0] rounded-xl px-3 py-2 text-[#292D2B] focus:outline-none focus:border-[#20362F]"
            >
              <option value="today">Today</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="season">This season</option>
            </select>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-xl bg-white border border-[#E7E6E0] text-[#292D2B] hover:border-[#91A594] transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#B67F68]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#E7E6E0] rounded-2xl shadow-xl z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E7E6E0] flex items-center justify-between bg-[#F5F4EF]/60">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#292D2B]">
                      Notifications ({unreadCount})
                    </span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs font-medium text-[#20362F] hover:underline flex items-center gap-1"
                      >
                        <Check className="w-3 h-3" /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#E7E6E0]">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          navigate(n.linkTo);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-[#F5F4EF] transition-colors ${
                          !n.read ? 'bg-[#E7ECE6]/30' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-[#292D2B]">{n.title}</p>
                          {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-[#20362F] mt-1 shrink-0" />}
                        </div>
                        <p className="text-xs text-[#858982] mt-0.5">{n.description}</p>
                        <p className="text-[10px] text-[#858982] mt-1">{n.timestamp}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => navigate('/app/settings')}
              className="hidden sm:block"
              aria-label="User settings"
            >
              <AthleteAvatar
                name={role === 'coach' ? 'Alex Morgan' : 'Jordan Bennett'}
                size="sm"
              />
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E7E6E0] px-2 py-1.5 flex items-center justify-around"
        aria-label="Mobile navigation"
      >
        {[
          { label: 'Home', to: '/app', icon: LayoutDashboard, end: true },
          { label: 'Team', to: '/app/team', icon: Users },
          { label: 'Analytics', to: '/app/analytics', icon: BarChart3 },
          { label: 'Goals', to: '/app/goals', icon: Target },
          { label: 'Profile', to: '/app/settings', icon: Settings },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center min-w-[56px] min-h-[44px] rounded-xl text-[10px] font-medium ${
                  isActive ? 'text-[#20362F] bg-[#E7ECE6]/70' : 'text-[#858982]'
                }`
              }
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
