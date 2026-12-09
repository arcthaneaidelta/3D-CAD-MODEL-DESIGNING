import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

interface PublicHeaderProps {
  transparentOverHero?: boolean;
}

const NAV_LINKS = [
  { label: 'World of Sheffield', to: '/world-of-sheffield' },
  { label: 'Collections', to: '/collections' },
  { label: 'Professional Program', to: '/professional-program' },
  { label: 'Education', to: '/education' },
  { label: 'Designers Scribe', to: '/designers-scribe' },
  { label: 'About', to: '/about' }
];

export const PublicHeader: React.FC<PublicHeaderProps> = ({ transparentOverHero = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { currentUser } = useDemo();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isLightText = transparentOverHero && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        isLightText
          ? 'bg-gradient-to-b from-charcoal/55 to-transparent text-porcelain border-b border-transparent'
          : 'bg-porcelain/95 backdrop-blur-sm text-charcoal border-b border-limestone'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        <Link to="/" className="flex flex-col leading-none group">
          <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-normal">
            SHEFFIELD
          </span>
          <span
            className={`font-sans text-[9px] uppercase tracking-[0.3em] mt-1 transition-colors ${
              isLightText ? 'text-porcelain/75' : 'text-stone'
            }`}
          >
            DESIGN ASSOCIATES
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.to !== '/' && location.pathname.startsWith(item.to + '/'));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`link-underline font-sans text-[12px] tracking-[0.1em] uppercase transition-colors ${
                  active
                    ? isLightText
                      ? 'text-porcelain font-medium'
                      : 'text-olive font-medium'
                    : isLightText
                      ? 'text-porcelain/85 hover:text-porcelain'
                      : 'text-charcoal/80 hover:text-charcoal'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-5">
          {currentUser && currentUser.status === 'approved' ? (
            <Link
              to="/portal"
              className={`link-underline font-sans text-[12px] uppercase tracking-[0.12em] ${
                isLightText ? 'text-porcelain' : 'text-olive font-medium'
              }`}
            >
              Member Portal
            </Link>
          ) : (
            <Link
              to="/login"
              className={`link-underline font-sans text-[12px] uppercase tracking-[0.12em] ${
                isLightText ? 'text-porcelain/90 hover:text-porcelain' : 'text-charcoal/85 hover:text-charcoal'
              }`}
            >
              Member Login
            </Link>
          )}
          <Link
            to="/apply"
            className={`px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
              isLightText
                ? 'bg-porcelain text-charcoal hover:bg-ivory'
                : 'bg-olive text-porcelain hover:bg-olive-dark'
            }`}
          >
            Apply for Membership
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="xl:hidden p-2"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-porcelain text-charcoal border-b border-limestone px-6 py-8 space-y-6 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav className="flex flex-col space-y-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-serif text-2xl text-charcoal hover:text-olive transition-colors py-1 border-b border-limestone/60"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/membership"
              className="font-serif text-2xl text-charcoal hover:text-olive transition-colors py-1 border-b border-limestone/60"
            >
              Membership Benefits
            </Link>
            <Link
              to="/contact"
              className="font-serif text-2xl text-charcoal hover:text-olive transition-colors py-1 border-b border-limestone/60"
            >
              Contact
            </Link>
          </nav>

          <div className="pt-2 flex flex-col gap-3">
            <Link
              to="/apply"
              className="w-full text-center px-6 py-3.5 bg-olive text-porcelain font-sans text-xs uppercase tracking-[0.18em]"
            >
              Apply for Membership
            </Link>
            <Link
              to={currentUser?.status === 'approved' ? '/portal' : '/login'}
              className="w-full text-center px-6 py-3 border border-charcoal/30 text-charcoal font-sans text-xs uppercase tracking-[0.18em]"
            >
              {currentUser?.status === 'approved' ? 'Enter Member Portal' : 'Member Login'}
            </Link>
            <Link
              to="/demo-admin"
              className="w-full text-center px-6 py-2.5 text-stone font-sans text-[11px] uppercase tracking-[0.16em]"
            >
              Demonstration Administration
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
