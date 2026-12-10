import React, { useState } from 'react';
import { Check, Copy, ArrowUp, ArrowUpRight } from 'lucide-react';

interface ContactAndFooterProps {
  onNavigate: (id: string) => void;
}

const SCOPE_ITEMS = [
  'Custom plastic casing',
  'Interchangeable magnetic mounting',
  'Panel mounting components',
  'FDM optimization',
  'Prototype iteration',
  'Final CAD handover',
];

export function ContactAndFooter({ onNavigate }: ContactAndFooterProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [requirements, setRequirements] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !requirements.trim()) {
      setError('Please complete your name, email, and project requirements.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopyDetails = () => {
    const text = `MuteMatrix Project Inquiry\nName: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nRequirements: ${requirements}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section
        id="contact"
        className="py-24 lg:py-32 bg-[#F5F4EF] border-t border-[#DEDFD8]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial */}
            <div className="lg:col-span-7">
              <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-4">
                Next Stage / Project Discussion
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-[#282C2A] leading-[1.12] mb-6">
                Let's bring the MuteMatrix system to its next stage.
              </h2>
              <p className="text-[15px] sm:text-base text-[#737873] leading-relaxed max-w-xl mb-8">
                Ready to move from concept to detailed mechanical design? Let's
                review the existing aluminum frame geometry, define the mounting
                interfaces, and develop a practical path toward functional
                prototypes.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => setFormOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#282C2A] text-[#FCFCF9] text-sm font-medium hover:bg-[#687A6B] transition-colors rounded-[2px]"
                >
                  <span>Discuss the project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('process')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent border border-[#DEDFD8] text-[#282C2A] text-sm font-medium hover:border-[#687A6B] transition-colors rounded-[2px]"
                >
                  <span>Review the development scope</span>
                </button>
              </div>
            </div>

            {/* Right: Scope Summary or Contact Form */}
            <div className="lg:col-span-5">
              {!formOpen ? (
                <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6 sm:p-8">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-4">
                    Project Scope Summary
                  </div>
                  <div className="space-y-3">
                    {SCOPE_ITEMS.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 text-sm text-[#282C2A] pb-2.5 border-b border-[#DEDFD8] last:border-b-0 last:pb-0"
                      >
                        <Check className="w-4 h-4 text-[#687A6B] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6 sm:p-8">
                  {submitted ? (
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 text-[#687A6B] font-mono-tech text-xs uppercase">
                        <Check className="w-4 h-4" />
                        <span>Inquiry Prepared</span>
                      </div>
                      <h3 className="font-heading text-xl font-medium text-[#282C2A]">
                        Project brief ready for review.
                      </h3>
                      <p className="text-xs text-[#737873] leading-relaxed">
                        This frontend demonstration has prepared your inquiry
                        details locally. Copy the summary below to include in your
                        direct message.
                      </p>
                      <div className="flex flex-wrap gap-2.5 pt-2">
                        <button
                          onClick={handleCopyDetails}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#282C2A] text-[#FCFCF9] text-xs font-medium"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copied ? 'Copied' : 'Copy details'}</span>
                        </button>
                        <button
                          onClick={() => {
                            setSubmitted(false);
                            setFormOpen(false);
                          }}
                          className="px-4 py-2 border border-[#DEDFD8] text-xs text-[#737873] hover:text-[#282C2A]"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="flex items-center justify-between border-b border-[#DEDFD8] pb-3">
                        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873]">
                          Project Inquiry
                        </span>
                        <button
                          type="button"
                          onClick={() => setFormOpen(false)}
                          className="font-mono-tech text-[10px] text-[#737873] hover:text-[#282C2A]"
                        >
                          CANCEL
                        </button>
                      </div>

                      {error && (
                        <div className="p-2.5 bg-[#EBEAE4] border border-[#A88F70] text-xs text-[#282C2A]">
                          {error}
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-medium text-[#282C2A] mb-1">
                          Name *
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#F5F4EF] border border-[#DEDFD8] focus:outline-none focus:border-[#687A6B]"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#282C2A] mb-1">
                          Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#F5F4EF] border border-[#DEDFD8] focus:outline-none focus:border-[#687A6B]"
                          placeholder="name@company.com"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#282C2A] mb-1">
                          Company
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#F5F4EF] border border-[#DEDFD8] focus:outline-none focus:border-[#687A6B]"
                          placeholder="MuteSET / Organization"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#282C2A] mb-1">
                          Project requirements *
                        </label>
                        <textarea
                          rows={3}
                          value={requirements}
                          onChange={(e) => setRequirements(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#F5F4EF] border border-[#DEDFD8] focus:outline-none focus:border-[#687A6B]"
                          placeholder="Extrusion STEP availability, target panel types, prototype goals..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-[#282C2A] text-[#FCFCF9] text-xs font-medium tracking-wider uppercase hover:bg-[#687A6B] transition-colors"
                      >
                        Send Project Inquiry
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#EBEAE4] border-t border-[#DEDFD8] py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-10 border-b border-[#DEDFD8]">
            <div>
              <div className="font-heading text-lg font-semibold text-[#282C2A]">
                MuteMatrix
              </div>
              <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#737873] uppercase mt-1">
                Modular Mounting System
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-xs text-[#737873]">
              {[
                ['Overview', 'overview'],
                ['System', 'system'],
                ['Configurator', 'configurator'],
                ['Engineering', 'additive-manufacturing'],
                ['Process', 'process'],
              ].map(([label, target]) => (
                <button
                  key={target}
                  onClick={() => onNavigate(target)}
                  className="hover:text-[#282C2A] transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="md:text-right">
              <div className="text-xs font-medium text-[#282C2A]">
                MuteSET / Product Development Concept
              </div>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#687A6B] uppercase tracking-wider mt-2 hover:text-[#282C2A]"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[10px] text-[#737873] uppercase tracking-wider">
            <span>Interactive Engineering Concept</span>
            <span>
              Conceptual CAD Demonstration — Illustrative Dimensions Only
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
