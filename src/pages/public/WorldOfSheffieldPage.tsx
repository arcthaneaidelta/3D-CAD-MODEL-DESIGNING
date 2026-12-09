import React from 'react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { Reveal } from '../../components/common/Reveal';

const DISCIPLINES = [
  {
    title: 'Fine Art',
    image: '/images/collection-heritage.jpg',
    desc: 'Curated original fine art collections uniting painterly craft, tactile surface materiality, and museum-grade framing.'
  },
  {
    title: 'Personalized Portraiture',
    image: '/images/artwork-detail-1.jpg',
    desc: 'Bespoke portrait commissions celebrating personal heritage and enduring artistic craftsmanship.'
  },
  {
    title: 'Professional Design Relationships',
    image: '/images/env-residential.jpg',
    desc: 'Through Sheffield Design Associates, interior designers and architects access trade privileges, specifications, and project support.'
  },
  {
    title: 'Publishing',
    image: '/images/designers-scribe.jpg',
    desc: 'Editorial publications including Designers Scribe, sharing curatorial essays, studio insights, and material perspectives.'
  },
  {
    title: 'Specialty Gifts',
    image: '/images/collection-natural.jpg',
    desc: 'Thoughtfully crafted artistic editions and objects conceived for collectors, hospitality partners, and private clients.'
  },
  {
    title: 'International Art Marketing',
    image: '/images/collection-signature.jpg',
    desc: 'Global representation and commercial positioning connecting original fine art with discerning audiences worldwide.'
  }
];

export const WorldOfSheffieldPage: React.FC = () => {
  return (
    <PublicLayout>
      <section className="py-20 sm:py-28 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="editorial-label-bronze">THE ORGANIZATION</p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] text-charcoal">
              World of Sheffield
            </h1>
            <p className="font-sans text-base leading-relaxed text-stone">
              World of Sheffield brings together six connected creative disciplines—anchored by a
              shared commitment to original fine art, craftsmanship, and long-term professional
              partnerships.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Button to="/collections" variant="primary" withArrow>
                Explore Collections
              </Button>
              <Button to="/professional-program" variant="secondary">
                Professional Program
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6 overflow-hidden aspect-[4/3] bg-ivory">
            <img
              src="/images/world-sheffield.jpg"
              alt="World of Sheffield gallery studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-ivory">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="editorial-label-bronze mb-3">CONNECTED CREATIVE AREAS</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-charcoal">
              Six expressions of one artistic standard.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {DISCIPLINES.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 60}>
                <article className="space-y-4">
                  <div className="overflow-hidden aspect-[4/3] bg-porcelain">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="editorial-label">0{idx + 1}</p>
                  <h3 className="font-serif text-2xl text-charcoal">{item.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-stone">{item.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
