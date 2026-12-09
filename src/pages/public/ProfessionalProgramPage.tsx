import React from 'react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { Reveal } from '../../components/common/Reveal';

export const ProfessionalProgramPage: React.FC = () => {
  return (
    <PublicLayout>
      <section className="py-20 sm:py-28 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="editorial-label-bronze">SHEFFIELD PROFESSIONAL PROGRAM</p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] text-charcoal">
              Designed for how design studios actually work.
            </h1>
            <p className="font-sans text-base leading-relaxed text-stone">
              Our approved professional membership program provides interior designers, architects,
              and hospitality specifiers with structured trade privileges, specification resources,
              project curation tools, and continuing fine art education.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Button to="/apply" variant="primary" withArrow>
                Apply for Membership
              </Button>
              <Button to="/membership" variant="secondary">
                Explore All Benefits
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6 overflow-hidden aspect-[4/3] bg-ivory">
            <img
              src="/images/env-commercial.jpg"
              alt="Architectural design studio with curated original fine art"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Application & Approval Process */}
      <section className="py-20 sm:py-28 bg-ivory border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="editorial-label-bronze mb-3">CONTROLLED ADMISSION</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-charcoal">
              The Membership Review Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Submit Credentials',
                desc: 'Complete our five-step professional application with business details, discipline, and trade credentials.'
              },
              {
                step: '02',
                title: 'Administrative Review',
                desc: 'Applications are verified by our membership administration team for professional eligibility.'
              },
              {
                step: '03',
                title: 'Account Activation',
                desc: 'Approved members receive portal access and assignment to their applicable professional trade tier (30%, 35%, or 40%).'
              },
              {
                step: '04',
                title: 'Studio Collaboration',
                desc: 'Organize client projects, download tear sheets, request project quotations, and join educational sessions.'
              }
            ].map((s, idx) => (
              <Reveal key={s.step} delayMs={idx * 70}>
                <div className="border-t border-charcoal/20 pt-6 space-y-3">
                  <p className="font-sans text-xs tracking-[0.22em] text-bronze">{s.step}</p>
                  <h3 className="font-serif text-2xl text-charcoal">{s.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-stone">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Pillars */}
      <section className="py-20 sm:py-28 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="editorial-label-bronze">ELIGIBILITY</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Qualified Design Participants
            </h2>
            <p className="font-sans text-sm leading-relaxed text-stone">
              Membership is reserved for active professionals operating in residential, commercial,
              or hospitality design.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              'Interior Designers',
              'Licensed Architects',
              'Hospitality Design Professionals',
              'Residential Design Studios',
              'Commercial Design Firms',
              'Approved Art Specifiers & Trade Participants'
            ].map((role) => (
              <div key={role} className="bg-gallery border border-limestone px-5 py-4 flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-olive rounded-full shrink-0" />
                <span className="font-sans text-sm text-charcoal">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
