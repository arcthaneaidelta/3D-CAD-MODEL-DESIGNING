import React, { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from '../ui/Logo';

interface MarketingLayoutProps {
  transparentHero?: boolean;
}

export const MarketingLayout: React.FC<MarketingLayoutProps> = ({ transparentHero = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = transparentHero && !scrolled && !mobileOpen;

  const navLinks = [
    { label: 'Platform', to: '/features' },
    { label: 'Performance', to: '/performance' },
    { label: 'Teams', to: '/teams' },
    { label: 'Athletes', to: '/athletes' },
    { label: 'About', to: '/about' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4EF] text-[#292D2B]">
      {/* Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent text-white'
            : 'bg-[#F5F4EF]/95 backdrop-blur-md text-[#292D2B] border-b border-[#E7E6E0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link to="/" aria-label="STRIDE Home">
            <Logo variant={isTransparent ? 'light' : 'dark'} size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isTransparent
                      ? isActive
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                      : isActive
                      ? 'text-[#20362F]'
                      : 'text-[#5A5E58] hover:text-[#20362F]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                isTransparent
                  ? 'text-white/90 hover:text-white hover:bg-white/10'
                  : 'text-[#292D2B] hover:bg-[#E7ECE6]/70'
              }`}
            >
              Sign in
            </Link>
            <Link
              to="/login"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                isTransparent
                  ? 'bg-white text-[#20362F] hover:bg-[#F5F4EF]'
                  : 'bg-[#20362F] text-white hover:bg-[#172923]'
              }`}
            >
              <span>Explore the platform</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-xl"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#F5F4EF] text-[#292D2B] border-b border-[#E7E6E0] px-4 py-5 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block py-2 text-base font-medium text-[#292D2B] hover:text-[#20362F]"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#E7E6E0] flex flex-col gap-2">
              <Link
                to="/login"
                className="w-full text-center py-2.5 rounded-xl border border-[#E7E6E0] bg-white text-sm font-medium"
              >
                Sign in
              </Link>
              <Link
                to="/login"
                className="w-full text-center py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium"
              >
                Explore the platform
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#172923] text-[#F5F4EF] pt-16 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <Logo variant="light" size="md" />
              <p className="mt-4 text-sm text-[#91A594] leading-relaxed max-w-xs">
                Team performance intelligence for sports clubs, coaches, and athletes.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#91A594] mb-4">
                Platform
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li><Link to="/features" className="hover:text-white transition-colors">Overview</Link></li>
                <li><Link to="/performance" className="hover:text-white transition-colors">Fitness &amp; Endurance</Link></li>
                <li><Link to="/performance" className="hover:text-white transition-colors">Strength &amp; Recovery</Link></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Analytics</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#91A594] mb-4">
                Company
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li><Link to="/about" className="hover:text-white transition-colors">About STRIDE</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/teams" className="hover:text-white transition-colors">For Teams</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#91A594] mb-4">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li><Link to="/login" className="hover:text-white transition-colors">Sign in</Link></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Interactive Demo</Link></li>
                <li><Link to="/athletes" className="hover:text-white transition-colors">Athlete Development</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#91A594]">
            <p>© {new Date().getFullYear()} STRIDE Performance Intelligence. Interactive Client Demonstration.</p>
            <div className="flex items-center gap-6">
              <Link to="/about" className="hover:text-white transition-colors">Demo Notice</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Status</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
