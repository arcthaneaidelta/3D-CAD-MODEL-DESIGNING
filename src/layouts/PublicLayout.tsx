import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Compass,
  ChevronDown,
  Briefcase,
  Shield,
  Bookmark,
  ArrowRight,
} from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { CookieBanner } from '../components/common/CookieBanner';
import { WalkthroughModal } from '../components/common/WalkthroughModal';
import { useTranslation } from '../hooks/useTranslation';
import { useAppStore } from '../store/useAppStore';

export const PublicLayout: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const { setCookieModalOpen, savedJobIds, activeWalkthrough, setActiveWalkthrough } =
    useAppStore();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-[#24483F]' : 'text-[#292D2A] hover:text-[#24483F]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F1] text-[#292D2A]">
      {/* Subtle Demo Mode Bar */}
      <div className="bg-[#24483F] text-[#F7F6F1] text-[11px] py-1.5 px-4 flex items-center justify-between gap-2">
        <span className="truncate">{t.footer.demoNotice}</span>
        <div className="flex items-center gap-3 shrink-0">
          {activeWalkthrough && (
            <button
              type="button"
              onClick={() => setActiveWalkthrough(null)}
              className="underline text-[#DCCCB4] hover:text-white"
            >
              Exit Walkthrough
            </button>
          )}
          <button
            type="button"
            onClick={() => setWalkthroughOpen(true)}
            className="inline-flex items-center gap-1 text-[#DCCCB4] hover:text-white font-medium"
          >
            <Compass className="w-3 h-3" />
            <span>{t.nav.exploreDemo}</span>
          </button>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-30 bg-[#F7F6F1]/95 backdrop-blur-sm border-b border-[#E8E6DE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link to="/" aria-label="EUROBRIDGE Home">
              <Logo variant="dark" />
            </Link>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
              <NavLink to="/jobs" className={navLinkClass}>
                {t.nav.jobs}
              </NavLink>
              <NavLink to="/for-employers" className={navLinkClass}>
                {t.nav.forEmployers}
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                {t.nav.about}
              </NavLink>
              <NavLink to="/faq" className={navLinkClass}>
                {t.nav.faq}
              </NavLink>
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSelector />

            <div className="relative">
              <button
                type="button"
                onClick={() => setDemoMenuOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E6DE] bg-white text-xs font-medium text-[#292D2A] hover:border-[#24483F]/40 transition-colors"
              >
                <span>{t.nav.demoAccount}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#747A74]" />
              </button>

              {demoMenuOpen && (
                <div
                  onMouseLeave={() => setDemoMenuOpen(false)}
                  className="absolute right-0 mt-1.5 w-52 bg-white border border-[#E8E6DE] rounded-xl shadow-md py-1.5 z-40"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setDemoMenuOpen(false);
                      navigate('/employer/dashboard');
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#292D2A] hover:bg-[#F7F6F1] text-left"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#24483F]" />
                    <span>{t.nav.employerPortal}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDemoMenuOpen(false);
                      navigate('/admin');
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#292D2A] hover:bg-[#F7F6F1] text-left"
                  >
                    <Shield className="w-3.5 h-3.5 text-[#B87962]" />
                    <span>{t.nav.adminPanel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDemoMenuOpen(false);
                      navigate('/jobs?saved=true');
                    }}
                    className="w-full flex items-center justify-between px-3.5 py-2 text-xs text-[#292D2A] hover:bg-[#F7F6F1] text-left"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Bookmark className="w-3.5 h-3.5 text-[#82998A]" />
                      <span>{t.nav.savedJobs}</span>
                    </span>
                    <span className="text-[11px] font-semibold text-[#24483F]">
                      {savedJobIds.length}
                    </span>
                  </button>
                </div>
              )}
            </div>

            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#24483F] text-white text-xs font-semibold hover:bg-[#1B362F] transition-colors"
            >
              <span>{t.nav.findJob}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSelector />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded-lg border border-[#E8E6DE] bg-white text-[#292D2A]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto w-80 max-w-full bg-[#F7F6F1] h-full p-6 flex flex-col justify-between shadow-xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-8">
                <Logo variant="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg border border-[#E8E6DE] bg-white"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-4 mb-8">
                <Link
                  to="/jobs"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#292D2A] py-1"
                >
                  {t.nav.jobs}
                </Link>
                <Link
                  to="/for-employers"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#292D2A] py-1"
                >
                  {t.nav.forEmployers}
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#292D2A] py-1"
                >
                  {t.nav.about}
                </Link>
                <Link
                  to="/faq"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#292D2A] py-1"
                >
                  {t.nav.faq}
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#292D2A] py-1"
                >
                  {t.nav.contact}
                </Link>
              </nav>

              <div className="border-t border-[#E8E6DE] pt-5 space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#747A74]">
                  {t.nav.demoAccount}
                </p>
                <Link
                  to="/employer/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white border border-[#E8E6DE] text-sm font-medium"
                >
                  <Briefcase className="w-4 h-4 text-[#24483F]" />
                  <span>{t.nav.employerPortal}</span>
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white border border-[#E8E6DE] text-sm font-medium"
                >
                  <Shield className="w-4 h-4 text-[#B87962]" />
                  <span>{t.nav.adminPanel}</span>
                </Link>
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <Link
                to="/jobs"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#24483F] text-white text-sm font-semibold"
              >
                <span>{t.nav.findJob}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#24483F] text-[#F7F6F1] border-t border-[#1B362F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-2 space-y-4">
              <Logo variant="light" />
              <p className="text-sm text-[#DCCCB4]/90 leading-relaxed max-w-sm">
                {t.footer.statement}
              </p>
              <div className="pt-2">
                <LanguageSelector dark />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DCCCB4] mb-4">
                {t.footer.forCandidates}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F7F6F1]/80">
                <li>
                  <Link to="/jobs" className="hover:text-white transition-colors">
                    {t.nav.jobs}
                  </Link>
                </li>
                <li>
                  <Link to="/jobs?country=Germany" className="hover:text-white transition-colors">
                    Germany
                  </Link>
                </li>
                <li>
                  <Link to="/jobs?country=Austria" className="hover:text-white transition-colors">
                    Austria
                  </Link>
                </li>
                <li>
                  <Link to="/jobs?saved=true" className="hover:text-white transition-colors">
                    {t.nav.savedJobs}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DCCCB4] mb-4">
                {t.footer.forEmployers}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F7F6F1]/80">
                <li>
                  <Link to="/for-employers" className="hover:text-white transition-colors">
                    {t.nav.forEmployers}
                  </Link>
                </li>
                <li>
                  <Link to="/employer/register" className="hover:text-white transition-colors">
                    Company Registration
                  </Link>
                </li>
                <li>
                  <Link to="/employer/dashboard" className="hover:text-white transition-colors">
                    {t.nav.employerPortal}
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-white transition-colors">
                    {t.nav.adminPanel}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DCCCB4] mb-4">
                {t.footer.helpSupport}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F7F6F1]/80">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white transition-colors">
                    {t.nav.faq}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    {t.nav.contact}
                  </Link>
                </li>
                <li>
                  <span className="text-[#DCCCB4]/80">demo@eurobridge-example.eu</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F6F1]/70">
            <p>© 2026 EUROBRIDGE. Interactive Frontend Demonstration.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/legal/privacy" className="hover:text-white">
                {t.footer.privacy}
              </Link>
              <Link to="/legal/terms" className="hover:text-white">
                {t.footer.terms}
              </Link>
              <Link to="/legal/cookies" className="hover:text-white">
                Cookie Policy
              </Link>
              <button
                type="button"
                onClick={() => setCookieModalOpen(true)}
                className="hover:text-white underline underline-offset-4"
              >
                {t.footer.cookies}
              </button>
            </div>
          </div>
        </div>
      </footer>

      <CookieBanner />
      <WalkthroughModal open={walkthroughOpen} onClose={() => setWalkthroughOpen(false)} />
    </div>
  );
};
