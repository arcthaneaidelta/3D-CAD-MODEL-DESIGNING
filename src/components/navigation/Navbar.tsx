import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export type NavSectionId =
  | 'overview'
  | 'system'
  | 'configurator'
  | 'engineering'
  | 'process';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; target: string }[] = [
  { id: 'overview', label: 'Overview', target: 'overview' },
  { id: 'system', label: 'System', target: 'system' },
  { id: 'configurator', label: 'Configurator', target: 'configurator' },
  { id: 'engineering', label: 'Engineering', target: 'additive-manufacturing' },
  { id: 'process', label: 'Process', target: 'process' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FCFCF9]/92 backdrop-blur-md border-b border-[#DEDFD8] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => handleLinkClick('overview')}
            className="text-left group focus:outline-none"
          >
            <div className="font-heading text-lg sm:text-xl font-semibold tracking-tight text-[#282C2A] group-hover:text-[#687A6B] transition-colors">
              MuteMatrix
            </div>
            <div className="font-mono-tech text-[9px] tracking-[0.2em] text-[#737873] uppercase">
              Modular Mounting System
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.target)}
                  className="relative py-1.5 text-[13px] font-medium tracking-wide transition-colors text-[#737873] hover:text-[#282C2A]"
                >
                  <span className={isActive ? 'text-[#282C2A]' : ''}>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#687A6B]"
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleLinkClick('assembly-explorer')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium bg-[#282C2A] text-[#FCFCF9] hover:bg-[#687A6B] transition-colors rounded-[2px]"
            >
              <span>Explore the concept</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 text-[#282C2A] hover:text-[#687A6B] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 bg-[#F5F4EF] pt-24 px-6 pb-8 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#737873] uppercase mb-3">
                Navigation
              </div>
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleLinkClick(item.target)}
                    className={`text-left py-3.5 border-b border-[#DEDFD8] font-heading text-2xl font-medium flex items-center justify-between ${
                      isActive ? 'text-[#687A6B]' : 'text-[#282C2A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#687A6B]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-[#DEDFD8]">
              <button
                onClick={() => handleLinkClick('assembly-explorer')}
                className="w-full py-3.5 px-5 bg-[#282C2A] text-[#FCFCF9] text-sm font-medium flex items-center justify-center gap-2 rounded-[2px]"
              >
                <span>Explore the concept</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="font-mono-tech text-[10px] text-[#737873] text-center mt-4 uppercase tracking-widest">
                MuteSET / Interactive Engineering Demo
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
