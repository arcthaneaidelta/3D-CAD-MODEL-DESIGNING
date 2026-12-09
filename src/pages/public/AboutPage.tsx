import React from 'react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { Reveal } from '../../components/common/Reveal';

export const AboutPage: React.FC = () => {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <p className="editorial-label-bronze">ABOUT SHEFFIELD DESIGN ASSOCIATES</p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] text-charcoal">
              A dedicated fine art program built for design professionals.
            </h1>
            <p className="font-sans text-base sm:text-lg leading-relaxed text-stone">
              Sheffield Design Associates brings together original fine artwork, archival
              craftsmanship, and structured professional support for interior designers,
              architects, and hospitality design practices.
            </p>
          </div>
        </div>
      </section>

      {/* Full-width visual */}
      <section className="bg-ivory">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-12">
          <div className="aspect-[16/7] overflow-hidden bg-porcelain">
            <img
              src="/images/world-sheffield.jpg"
              alt="Sheffield fine art studio and curatorial environment"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Philosophy & Relationship */}
      <section className="py-20 sm:py-28 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <p className="editorial-label-bronze mb-3">OUR PHILOSOPHY</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
                  Artwork as an integral architectural element.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-sm sm:text-base leading-relaxed text-stone">
                <p>
                  We believe original fine art should be considered alongside architecture,
                  lighting, and natural materials from the earliest stages of a project. Every work
                  represented in our demonstration collections is presented with clear dimensions,
                  medium details, framing profiles, and installation guidance.
                </p>
                <p>
                  As part of the wider World of Sheffield organization, Sheffield Design Associates
                  is structured to cultivate lasting, high-trust relationships with qualified trade
                  participants rather than transactional retail sales.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-limestone">
              {[
                {
                  label: 'WHO WE SERVE',
                  title: 'Interior Designers & Architects',
                  desc: 'Residential and commercial design studios specifying original fine art for private residences, estates, and executive environments.'
                },
                {
                  label: 'HOSPITALITY',
                  title: 'Hospitality Design Professionals',
                  desc: 'Specifiers and ownership groups curating cohesive fine art programs across boutique hotels, lobbies, and private suites.'
                },
                {
                  label: 'PARTNERSHIP',
                  title: 'Qualified Commercial Participants',
                  desc: 'Approved trade professionals seeking structured pricing tiers, specification resources, and dedicated project support.'
                }
              ].map((card) => (
                <div key={card.title} className="space-y-3">
                  <p className="editorial-label-bronze">{card.label}</p>
                  <h3 className="font-serif text-2xl text-charcoal">{card.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-stone">{card.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-woodland text-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-bronze">
              BEGIN YOUR APPLICATION
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Join Sheffield Design Associates
            </h2>
            <p className="font-sans text-sm text-porcelain/75">
              Apply for professional membership to unlock exclusive collections, trade privileges,
              and project resources.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button to="/apply" variant="light" withArrow>
              Apply for Membership
            </Button>
            <Button to="/membership" variant="outline-light">
              View Benefits
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
