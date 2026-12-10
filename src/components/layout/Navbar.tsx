import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, ChevronDown } from 'lucide-react';
import { MegaMenu } from '../interactions/MegaMenu';
import { MobileMenu } from './MobileMenu';
import { useEnquiry } from '../../app/EnquiryContext';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled && !megaOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
  }, [pathname]);

  const navLinkClass = (path: string) => {
    const active = pathname === path || (path !== '/' && pathname.startsWith(path));
    return `relative py-1 text-sm font-medium tracking-wide transition-colors duration-300 ${
      isTransparent
        ? active
          ? 'text-white'
          : 'text-[#F4F1E9]/85 hover:text-white'
        : active
        ? 'text-[#35483B]'
        : 'text-[#252A25]/80 hover:text-[#35483B]'
    }`;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent border-b border-white/10'
            : 'bg-[#F4F1E9]/95 backdrop-blur-md border-b border-[#E5DED0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-[76px] flex items-center justify-between gap-4">
          <Link
            to="/"
            className={`font-serif text-xl sm:text-2xl tracking-[0.12em] uppercase transition-colors ${
              isTransparent ? 'text-white' : 'text-[#252A25]'
            }`}
          >
            FIELD &amp; FOREST
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            <Link to="/" className={navLinkClass('/')}>
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
            >
              <Link
                to="/cabins"
                className={`${navLinkClass('/cabins')} inline-flex items-center gap-1`}
                aria-expanded={megaOpen}
              >
                <span>Cabins</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            </div>

            <Link to="/bespoke" className={navLinkClass('/bespoke')}>
              Bespoke
            </Link>
            <Link to="/about" className={navLinkClass('/about')}>
              Our Story
            </Link>
            <Link to="/gallery" className={navLinkClass('/gallery')}>
              Gallery
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openEnquiry()}
              className={`hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer min-h-[42px] ${
                isTransparent
                  ? 'bg-[#F4F1E9] text-[#252A25] hover:bg-white'
                  : 'bg-[#35483B] text-[#F4F1E9] hover:bg-[#252A25]'
              }`}
            >
              <span>Enquire now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden p-2 rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer ${
                isTransparent ? 'text-white hover:bg-white/10' : 'text-[#252A25] hover:bg-[#E5DED0]'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <MegaMenu isOpen={megaOpen} onClose={() => setMegaOpen(false)} />
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};
