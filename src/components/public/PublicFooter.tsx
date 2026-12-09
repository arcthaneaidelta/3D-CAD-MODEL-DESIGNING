import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export const PublicFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-woodland text-porcelain">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-porcelain/15">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="font-serif text-3xl tracking-[0.2em] text-porcelain">SHEFFIELD</p>
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-sage mt-1">
                DESIGN ASSOCIATES
              </p>
            </div>
            <p className="font-sans text-sm leading-relaxed text-porcelain/75 max-w-sm">
              An exclusive fine art destination serving interior designers, architects, and
              hospitality professionals. Part of the World of Sheffield ecosystem.
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-bronze">
              Interactive Frontend Demonstration
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-sage">Explore</p>
            <ul className="space-y-2.5 text-sm text-porcelain/80">
              <li>
                <Link to="/collections" className="hover:text-porcelain transition-colors">
                  Premier Signature Collections
                </Link>
              </li>
              <li>
                <Link to="/professional-program" className="hover:text-porcelain transition-colors">
                  Professional Program
                </Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-porcelain transition-colors">
                  Membership Benefits
                </Link>
              </li>
              <li>
                <Link to="/world-of-sheffield" className="hover:text-porcelain transition-colors">
                  World of Sheffield
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-porcelain transition-colors">
                  About Sheffield Design Associates
                </Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-porcelain transition-colors">
                  Professional Education
                </Link>
              </li>
              <li>
                <Link to="/designers-scribe" className="hover:text-porcelain transition-colors">
                  Designers Scribe
                </Link>
              </li>
            </ul>
          </div>

          {/* Professional Access */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-sage">
              Professional Access
            </p>
            <ul className="space-y-2.5 text-sm text-porcelain/80">
              <li>
                <Link to="/login" className="hover:text-porcelain transition-colors">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/apply" className="hover:text-porcelain transition-colors">
                  Apply for Membership
                </Link>
              </li>
              <li>
                <Link to="/portal/resources" className="hover:text-porcelain transition-colors">
                  Professional Resources
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-porcelain transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
              <li>
                <Link to="/demo-admin" className="text-bronze hover:text-porcelain transition-colors">
                  Demo Administration
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-sage">
              Professional Inquiries
            </p>
            <div className="space-y-3 text-sm text-porcelain/75">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-porcelain/50">
                  Membership Assistance (Sample)
                </p>
                <p>membership@sheffield-demo.example</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-porcelain/50">
                  Trade & Curatorial Desk (Sample)
                </p>
                <p>advisory@sheffield-demo.example</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-porcelain/50">
                  Demonstration Notice
                </p>
                <p className="text-xs leading-relaxed text-porcelain/60">
                  All contact details, artwork entries, and pricing are illustrative demonstration
                  placeholders prepared for Wise Origin, Inc.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-porcelain/60">
          <div className="flex flex-wrap items-center gap-6">
            <span>© {new Date().getFullYear()} World of Sheffield / Sheffield Design Associates (Demonstration)</span>
            <Link to="/contact" className="hover:text-porcelain transition-colors">
              Privacy Policy (Placeholder)
            </Link>
            <Link to="/contact" className="hover:text-porcelain transition-colors">
              Terms of Use (Placeholder)
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-[11px] text-porcelain/75 hover:text-porcelain transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
