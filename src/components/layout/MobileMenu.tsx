import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useEnquiry } from '../../app/EnquiryContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { pathname } = useLocation();
  const { openEnquiry } = useEnquiry();
  const [cabinsExpanded, setCabinsExpanded] = React.useState(false);

  useEffect(() => {
    onClose();
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 lg:hidden bg-[#F4F1E9] text-[#252A25] flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between px-6 h-[72px] border-b border-[#E5DED0]">
            <Link to="/" onClick={onClose} className="font-serif text-xl tracking-[0.12em] uppercase">
              FIELD &amp; FOREST
            </Link>
            <button
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 rounded-full hover:bg-[#E5DED0] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-6 py-8 flex flex-col gap-2" aria-label="Mobile menu">
            <Link
              to="/"
              onClick={onClose}
              className="py-3 text-2xl font-serif border-b border-[#E5DED0]/70"
            >
              Home
            </Link>

            <div className="border-b border-[#E5DED0]/70">
              <button
                onClick={() => setCabinsExpanded(!cabinsExpanded)}
                aria-expanded={cabinsExpanded}
                className="w-full py-3 flex items-center justify-between text-2xl font-serif cursor-pointer"
              >
                <span>Cabins</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    cabinsExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {cabinsExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pb-3 pl-3 flex flex-col gap-2"
                  >
                    <Link to="/cabins" onClick={onClose} className="py-1.5 text-sm font-medium text-[#35483B]">
                      All Cabins
                    </Link>
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/cabins?category=${encodeURIComponent(cat.filterValue)}`}
                        onClick={onClose}
                        className="py-1.5 text-sm text-[#77786F]"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/bespoke"
              onClick={onClose}
              className="py-3 text-2xl font-serif border-b border-[#E5DED0]/70"
            >
              Bespoke
            </Link>
            <Link
              to="/about"
              onClick={onClose}
              className="py-3 text-2xl font-serif border-b border-[#E5DED0]/70"
            >
              Our Story
            </Link>
            <Link
              to="/how-it-works"
              onClick={onClose}
              className="py-3 text-2xl font-serif border-b border-[#E5DED0]/70"
            >
              How It Works
            </Link>
            <Link
              to="/gallery"
              onClick={onClose}
              className="py-3 text-2xl font-serif border-b border-[#E5DED0]/70"
            >
              Gallery
            </Link>
            <Link
              to="/faq"
              onClick={onClose}
              className="py-3 text-2xl font-serif border-b border-[#E5DED0]/70"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              onClick={onClose}
              className="py-3 text-2xl font-serif border-b border-[#E5DED0]/70"
            >
              Contact
            </Link>
          </nav>

          <div className="p-6 border-t border-[#E5DED0] bg-[#E5DED0]/40">
            <button
              onClick={() => {
                onClose();
                openEnquiry();
              }}
              className="w-full py-3.5 px-6 rounded-full bg-[#35483B] text-[#F4F1E9] font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enquire now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
