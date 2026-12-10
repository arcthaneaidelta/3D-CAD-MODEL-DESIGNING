import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

const FAQ_DATA = [
  {
    group: 'Candidate Questions',
    items: [
      {
        q: 'How do I apply for a job?',
        a: 'Open any job listing and click Apply Now. You will complete a 5-step Hungarian questionnaire—no CV upload required.',
      },
      {
        q: 'Do I need to upload a CV?',
        a: 'No. EUROBRIDGE replaces traditional CV uploads with a structured Hungarian multiple-choice questionnaire.',
      },
      {
        q: 'Which countries are available?',
        a: 'Opportunities are focused on Germany, Austria, Switzerland, and the Netherlands.',
      },
      {
        q: 'How will the employer receive my application?',
        a: 'Your Hungarian answers are automatically mapped into a structured German or English summary for the employer.',
      },
      {
        q: 'How do I know if an employer is verified?',
        a: 'Verified employers display a green Verified Employer badge after completing KYB document review.',
      },
    ],
  },
  {
    group: 'Employer Questions',
    items: [
      {
        q: 'How do I register?',
        a: 'Visit For Employers and click Publish a job to complete company registration and upload KYB verification documents.',
      },
      {
        q: 'Why is company verification required?',
        a: 'Verification protects candidates from fraudulent listings and builds trust across the marketplace.',
      },
      {
        q: 'Why does my listing require approval?',
        a: 'Even after completing checkout, listings enter Pending Review so an administrator can verify details before publication.',
      },
      {
        q: 'How does payment work?',
        a: 'In this frontend demonstration, Stripe checkout and EU VAT scenarios are simulated locally without charging any card.',
      },
    ],
  },
];

export const FAQPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [openKey, setOpenKey] = useState<string | null>('0-0');

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="font-serif text-4xl text-[#292D2A] mb-3">
        Frequently Asked Questions
      </h1>
      <p className="text-sm text-[#747A74] mb-8">
        Find answers about applying in Hungarian, employer verification, and listing moderation.
      </p>

      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#E8E6DE] mb-10">
        <Search className="w-4 h-4 text-[#747A74]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions..."
          className="w-full bg-transparent text-sm focus:outline-none"
        />
      </div>

      <div className="space-y-10">
        {FAQ_DATA.map((section, sIdx) => {
          const filtered = section.items.filter(
            (item) =>
              item.q.toLowerCase().includes(query.toLowerCase()) ||
              item.a.toLowerCase().includes(query.toLowerCase())
          );
          if (filtered.length === 0) return null;

          return (
            <div key={section.group}>
              <h2 className="font-serif text-2xl text-[#24483F] mb-4">
                {section.group}
              </h2>
              <div className="space-y-2.5">
                {filtered.map((item, iIdx) => {
                  const key = `${sIdx}-${iIdx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={key}
                      className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#292D2A]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#747A74] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-[#747A74] leading-relaxed border-t border-[#E8E6DE] pt-3">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
