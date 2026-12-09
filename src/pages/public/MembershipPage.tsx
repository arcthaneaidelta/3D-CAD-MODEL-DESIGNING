import React from 'react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { Reveal } from '../../components/common/Reveal';

const BENEFITS = [
  {
    title: 'Approved Professional Access',
    desc: 'Private entry to the Sheffield Design Associates portal following administrative review and approval.'
  },
  {
    title: 'Premier Signature Collections',
    desc: 'Full browsing of curated collections, artwork details, framing profiles, and installation guidance.'
  },
  {
    title: 'Professional Trade Pricing',
    desc: 'Structured professional trade discount levels of 30%, 35%, and 40%, with project-specific quotation support.'
  },
  {
    title: 'Artwork Specification Materials',
    desc: 'Client-ready tear sheets, dimension notes, framing cross-sections, and installation protocols.'
  },
  {
    title: 'Professional Project Workspace',
    desc: 'Organize saved artwork into residential, commercial, or hospitality projects with notes and reference files.'
  },
  {
    title: 'Resource Downloads',
    desc: 'Searchable library of collection catalogs, high-resolution imagery packs, and presentation decks.'
  },
  {
    title: 'Educational Programming',
    desc: 'Complimentary registration for Live Lunch & Learn sessions, webinars, and recorded studio presentations.'
  },
  {
    title: 'Professional Support',
    desc: 'Direct access to our advisory desk for artwork inquiries, project assistance, and commercial questions.'
  }
];

export const MembershipPage: React.FC = () => {
  return (
    <PublicLayout>
      <section className="py-20 sm:py-28 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 max-w-4xl space-y-6">
          <p className="editorial-label-bronze">MEMBERSHIP BENEFITS</p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] text-charcoal">
            Privileges built around professional studio excellence.
          </h1>
          <p className="font-sans text-base leading-relaxed text-stone">
            Every element of Sheffield Design Associates membership is crafted to help interior
            designers and architects specify original fine art with clarity, confidence, and
            commercial precision.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BENEFITS.map((b, idx) => (
              <Reveal key={b.title} delayMs={idx * 40}>
                <div className="bg-gallery border border-limestone p-7 space-y-3 h-full">
                  <p className="editorial-label-bronze">0{idx + 1}</p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">{b.title}</h2>
                  <p className="font-sans text-sm leading-relaxed text-stone">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-woodland text-porcelain">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-bronze">
            READY TO JOIN?
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl">
            Apply for Professional Membership
          </h2>
          <p className="font-sans text-sm sm:text-base text-porcelain/75">
            Complete our five-step application or sign in with a demonstration account to explore
            the private portal immediately.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Button to="/apply" variant="light" withArrow>
              Begin Application
            </Button>
            <Button to="/login" variant="outline-light">
              Preview Member Portal
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
