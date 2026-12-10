import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { DEMO_CONFIG } from '../../config/demo';
import { useEnquiry } from '../../app/EnquiryContext';

export const Footer: React.FC = () => {
  const { openEnquiry } = useEnquiry();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#252A25] text-[#F4F1E9] pt-16 sm:pt-24 pb-10 border-t border-[#35483B]/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Top editorial row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#E5DED0]/15">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl sm:text-3xl tracking-[0.1em] uppercase">
              {DEMO_CONFIG.brandName}
            </p>
            <p className="mt-3 font-serif text-xl sm:text-2xl text-[#E5DED0]/90">
              {DEMO_CONFIG.tagline}
            </p>
            <p className="mt-4 text-sm text-[#E5DED0]/70 max-w-md leading-relaxed">
              Independent UK importer concept for architectural Nordic timber cabins manufactured in
              Lithuania by {DEMO_CONFIG.manufacturerName}.
            </p>

            {/* Newsletter demo */}
            <div className="mt-8 max-w-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B39A78] mb-2.5">
                Journal &amp; New Models (Demo)
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#E5DED0] py-2.5 px-4 rounded-full bg-[#35483B]/40 border border-[#35483B]">
                  <Check className="w-4 h-4 text-[#B39A78]" />
                  <span>Demonstration subscription recorded locally.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 bg-[#F4F1E9]/10 border border-[#E5DED0]/20 rounded-full px-4 py-2.5 text-sm text-[#F4F1E9] placeholder:text-[#E5DED0]/50 focus:outline-none focus:border-[#B39A78]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#35483B] text-[#F4F1E9] text-xs font-medium hover:bg-[#B39A78] hover:text-[#252A25] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39A78] mb-4">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-[#E5DED0]/80">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/cabins" className="hover:text-white transition-colors">
                    Our cabins
                  </Link>
                </li>
                <li>
                  <Link to="/bespoke" className="hover:text-white transition-colors">
                    Bespoke
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-white transition-colors">
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39A78] mb-4">
                Information
              </p>
              <ul className="space-y-2.5 text-sm text-[#E5DED0]/80">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About us
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-white transition-colors">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39A78] mb-4">
                Have a cabin in mind?
              </p>
              <p className="text-sm text-[#E5DED0]/80 leading-relaxed mb-4">
                Let&apos;s make it happen. Tell us what you are looking for and start a conversation.
              </p>
              <button
                onClick={() => openEnquiry()}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F1E9] border-b border-[#B39A78] pb-0.5 hover:text-[#B39A78] transition-colors cursor-pointer"
              >
                <span>Make an enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="mt-6 space-y-1 text-xs text-[#E5DED0]/60">
                <p>{DEMO_CONFIG.contact.phonePlaceholder}</p>
                <p>{DEMO_CONFIG.contact.emailPlaceholder}</p>
                <p>{DEMO_CONFIG.contact.addressPlaceholder}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E5DED0]/60">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© 2026 FIELD &amp; FOREST. DEMONSTRATION BRAND.</span>
            <Link to="/faq" className="hover:text-[#F4F1E9] transition-colors">
              Privacy Policy (Demo)
            </Link>
            <button
              onClick={() => {
                localStorage.removeItem('ff_cookie_consent');
                window.location.reload();
              }}
              className="hover:text-[#F4F1E9] transition-colors cursor-pointer"
            >
              Cookie Settings
            </button>
            <Link to="/faq" className="hover:text-[#F4F1E9] transition-colors">
              Terms &amp; Conditions (Demo)
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E5DED0]/80 hover:text-white transition-colors cursor-pointer min-h-[36px]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
