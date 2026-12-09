import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { Reveal } from '../../components/common/Reveal';
import { useDemo } from '../../context/DemoContext';

export const HomePage: React.FC = () => {
  const { collections, environments, events, articles, showToast } = useDemo();
  const envScrollRef = useRef<HTMLDivElement | null>(null);
  const [scribeEmail, setScribeEmail] = useState('');
  const [scribeSubscribed, setScribeSubscribed] = useState(false);

  const featuredEvent = events.find((e) => e.featured) ?? events[0];
  const featuredArticle = articles.find((a) => a.featured) ?? articles[0];

  const scrollEnvironments = (dir: 'left' | 'right') => {
    if (!envScrollRef.current) return;
    const offset = dir === 'left' ? -480 : 480;
    envScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const handleScribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scribeEmail.trim()) return;
    setScribeSubscribed(true);
    setScribeEmail('');
    showToast('Subscribed to Designers Scribe demonstration updates');
  };

  return (
    <PublicLayout transparentHeader>
      {/* 5.1 HERO SECTION */}
      <section className="relative min-h-[92vh] sm:min-h-screen w-full flex items-end overflow-hidden bg-woodland-deep">
        {/* Cinematic background with graceful static fallback */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/hero-interior.jpg"
            alt="Sunlit contemporary interior featuring original large-scale fine artwork"
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/30 to-charcoal/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/20 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-36 pb-20 sm:pb-24">
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-porcelain/85 mb-5 animate-fade-up">
              SHEFFIELD DESIGN ASSOCIATES
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] leading-[1.06] text-porcelain animate-mask-reveal">
              Extraordinary Original Art.
              <br />
              Exceptional Craftsmanship.
            </h1>
            <p
              className="mt-6 font-sans text-sm sm:text-base leading-relaxed text-porcelain/85 max-w-xl animate-fade-up"
              style={{ animationDelay: '180ms' }}
            >
              An exclusive professional destination for interior designers, architects, and design
              professionals seeking distinctive fine artwork for exceptional spaces.
            </p>
            <div
              className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up"
              style={{ animationDelay: '300ms' }}
            >
              <Button to="/collections" variant="light" size="lg" withArrow>
                Explore the Collections
              </Button>
              <Button to="/professional-program" variant="outline-light" size="lg">
                Discover the Professional Program
              </Button>
            </div>
          </div>
        </div>

        <a
          href="#brand-introduction"
          aria-label="Scroll to brand introduction"
          className="hidden sm:flex absolute bottom-8 right-12 z-10 items-center gap-2.5 text-porcelain/70 hover:text-porcelain transition-colors text-[10px] uppercase tracking-[0.26em]"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* 5.2 BRAND INTRODUCTION */}
      <section id="brand-introduction" className="py-24 sm:py-32 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="editorial-label-bronze mb-4">THE SHEFFIELD PHILOSOPHY</p>
                <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-charcoal">
                  Where exceptional artwork meets exceptional spaces.
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pl-8 lg:border-l border-limestone space-y-6">
                <p className="font-sans text-base sm:text-lg leading-relaxed text-charcoal/85">
                  Sheffield Design Associates is a dedicated professional fine art program created
                  for interior designers, architects, hospitality specifiers, and qualified
                  commercial design practices.
                </p>
                <p className="font-sans text-sm sm:text-base leading-relaxed text-stone">
                  We connect design studios with curated collections, archival framing
                  specifications, project curation tools, and approved trade privileges—supporting
                  every stage from schematic presentation to final installation.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <Link
                    to="/about"
                    className="link-underline inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-olive font-medium"
                  >
                    <span>Read About Sheffield</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/login"
                    className="link-underline inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-stone hover:text-charcoal"
                  >
                    <span>Preview the Member Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.3 PREMIER SIGNATURE COLLECTIONS (Asymmetric Editorial Grid) */}
      <section className="py-20 sm:py-28 bg-ivory border-y border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="editorial-label-bronze mb-3">THE SHEFFIELD COLLECTIONS</p>
                <h2 className="font-serif text-3xl sm:text-5xl text-charcoal">
                  Premier Signature Collections
                </h2>
              </div>
              <Link
                to="/collections"
                className="link-underline inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-charcoal"
              >
                <span>View All Collections</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Collection 1: Large Featured (7 cols) */}
            {collections[0] && (
              <Reveal className="lg:col-span-7">
                <Link
                  to={`/collections/${collections[0].slug}`}
                  className="group block"
                >
                  <div className="overflow-hidden bg-porcelain aspect-[16/11]">
                    <img
                      src={collections[0].heroImage}
                      alt={collections[0].name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="editorial-label mb-1.5">{collections[0].category}</p>
                      <h3 className="font-serif text-2xl sm:text-3xl text-charcoal group-hover:text-olive transition-colors">
                        {collections[0].name}
                      </h3>
                      <p className="mt-2 font-sans text-sm text-stone max-w-lg">
                        {collections[0].subtitle}
                      </p>
                    </div>
                    <span className="mt-1 inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.18em] text-olive shrink-0">
                      <span className="hidden sm:inline">Explore</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Collections 2 & 3: Stacked right (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              {collections.slice(1, 3).map((col, idx) => (
                <Reveal key={col.slug} delayMs={idx * 100}>
                  <Link to={`/collections/${col.slug}`} className="group block">
                    <div className="overflow-hidden bg-porcelain aspect-[16/10]">
                      <img
                        src={col.heroImage}
                        alt={col.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="editorial-label mb-1">{col.category}</p>
                        <h3 className="font-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                          {col.name}
                        </h3>
                        <p className="mt-1.5 font-sans text-xs sm:text-sm text-stone">
                          {col.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 mt-2 text-olive shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            {/* Collection 4: Wide Feature Beneath (12 cols) */}
            {collections[3] && (
              <Reveal className="lg:col-span-12 pt-4">
                <Link
                  to={`/collections/${collections[3].slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-limestone pt-10"
                >
                  <div className="lg:col-span-8 overflow-hidden bg-porcelain aspect-[16/9]">
                    <img
                      src={collections[3].heroImage}
                      alt={collections[3].name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="lg:col-span-4 space-y-4">
                    <p className="editorial-label-bronze">{collections[3].category}</p>
                    <h3 className="font-serif text-3xl sm:text-4xl text-charcoal group-hover:text-olive transition-colors">
                      {collections[3].name}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-stone">
                      {collections[3].description}
                    </p>
                    <span className="inline-flex items-center gap-2 pt-2 font-sans text-xs uppercase tracking-[0.18em] text-olive">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* 5.4 PROFESSIONAL PROGRAM INTRODUCTION (Dark Woodland) */}
      <section className="py-24 sm:py-32 bg-woodland text-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14 border-b border-porcelain/15">
              <div className="lg:col-span-7">
                <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-bronze mb-4">
                  PROFESSIONAL MEMBERSHIP
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-porcelain">
                  A more considered relationship with fine art.
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-6">
                <p className="font-sans text-sm sm:text-base leading-relaxed text-porcelain/80">
                  Approved members receive private access to exclusive collections, structured
                  trade privileges, downloadable specification resources, and a dedicated project
                  workspace.
                </p>
                <Button to="/membership" variant="light" withArrow>
                  Discover Membership
                </Button>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-14">
            {[
              {
                num: '01',
                title: 'Exclusive Artwork Access',
                desc: 'Explore curated collections, high-resolution imagery, framing profiles, and installation specifications.'
              },
              {
                num: '02',
                title: 'Professional Trade Privileges',
                desc: 'Approved professional trade tiers at 30%, 35%, and 40%, with project-specific quotation pathways.'
              },
              {
                num: '03',
                title: 'Dedicated Project Resources',
                desc: 'Organize client selections, tear sheets, reference elevations, and quotation requests in one workspace.'
              },
              {
                num: '04',
                title: 'Professional Education',
                desc: 'Live Lunch & Learn sessions, recorded presentations, and private Zoom curatorial consultations.'
              }
            ].map((item, idx) => (
              <Reveal key={item.num} delayMs={idx * 80}>
                <div className="space-y-3 border-t border-porcelain/15 pt-6">
                  <p className="font-sans text-[11px] tracking-[0.22em] text-bronze">{item.num}</p>
                  <h3 className="font-serif text-2xl text-porcelain">{item.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-porcelain/70">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 ARTWORK IN REAL ENVIRONMENTS (Horizontal Editorial Showcase) */}
      <section className="py-24 sm:py-32 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="editorial-label-bronze mb-3">IN SITU PRESENTATIONS</p>
              <h2 className="font-serif text-3xl sm:text-5xl text-charcoal">
                Art that transforms the spaces we inhabit.
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollEnvironments('left')}
                aria-label="Scroll environments left"
                className="p-3 border border-limestone hover:border-charcoal text-charcoal transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollEnvironments('right')}
                aria-label="Scroll environments right"
                className="p-3 border border-limestone hover:border-charcoal text-charcoal transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={envScrollRef}
            className="flex gap-8 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
          >
            {environments.map((env) => (
              <article
                key={env.id}
                className="min-w-[84vw] sm:min-w-[460px] lg:min-w-[540px] snap-start group"
              >
                <div className="overflow-hidden bg-ivory aspect-[4/3]">
                  <img
                    src={env.image}
                    alt={env.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="editorial-label-bronze">{env.category}</p>
                    <p className="font-sans text-xs text-stone">{env.location}</p>
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal">{env.title}</h3>
                  <p className="font-sans text-xs uppercase tracking-[0.14em] text-olive">
                    Featured Work: {env.artworkTitle}
                  </p>
                  <p className="font-sans text-sm text-stone leading-relaxed pt-1">
                    {env.description}
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/collections"
                      className="link-underline inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-charcoal"
                    >
                      <span>Explore Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5.6 WORLD OF SHEFFIELD */}
      <section className="py-20 sm:py-28 bg-ivory border-y border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 overflow-hidden bg-porcelain aspect-[4/3]">
                <img
                  src="/images/world-sheffield.jpg"
                  alt="Sunlit fine art gallery representing the World of Sheffield"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 lg:pl-8 space-y-6">
                <p className="editorial-label-bronze">THE WIDER ORGANIZATION</p>
                <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-charcoal">
                  World of Sheffield
                </h2>
                <p className="font-sans text-base leading-relaxed text-charcoal/85">
                  Sheffield Design Associates operates within the broader World of Sheffield—an
                  interconnected creative ecosystem encompassing fine art, personalized portraiture,
                  professional design relationships, publishing, specialty gifts, and international
                  art marketing.
                </p>
                <p className="font-sans text-sm leading-relaxed text-stone">
                  Together, these disciplines create a cohesive foundation for long-term
                  collaboration with design studios, collectors, and commercial partners.
                </p>
                <div className="pt-2">
                  <Button to="/world-of-sheffield" variant="secondary" withArrow>
                    Explore World of Sheffield
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.7 EDUCATIONAL OPPORTUNITIES */}
      <section className="py-24 sm:py-32 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <p className="editorial-label-bronze">PROFESSIONAL EDUCATION</p>
                <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-charcoal">
                  Curatorial dialogue & studio learning.
                </h2>
                <p className="font-sans text-sm sm:text-base leading-relaxed text-stone">
                  Engage with our curatorial team through Discover the World of Sheffield sessions,
                  Live Lunch & Learn programs, recorded presentations, and private Zoom
                  consultations tailored to your studio’s projects.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-charcoal/85">
                  {[
                    'Discover the World of Sheffield',
                    'Live Lunch & Learn Sessions',
                    'Recorded Studio Presentations',
                    'Private Zoom Consultations'
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-bronze rounded-full" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3">
                  <Button to="/education" variant="primary" withArrow>
                    Explore Education
                  </Button>
                </div>
              </div>

              {featuredEvent && (
                <div className="lg:col-span-7 bg-gallery border border-limestone p-6 sm:p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-5 overflow-hidden aspect-[4/3] bg-ivory">
                      <img
                        src={featuredEvent.image}
                        alt={featuredEvent.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-3">
                      <p className="editorial-label-bronze">FEATURED PROGRAM</p>
                      <h3 className="font-serif text-2xl text-charcoal leading-snug">
                        {featuredEvent.title}
                      </h3>
                      <p className="font-sans text-xs uppercase tracking-[0.14em] text-olive">
                        {featuredEvent.date} · {featuredEvent.duration}
                      </p>
                      <p className="font-sans text-sm text-stone leading-relaxed">
                        {featuredEvent.description}
                      </p>
                      <div className="pt-2">
                        <Link
                          to={`/education/${featuredEvent.slug}`}
                          className="link-underline inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-charcoal"
                        >
                          <span>View Program Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.8 DESIGNERS SCRIBE */}
      <section className="py-20 sm:py-28 bg-ivory border-t border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                <p className="editorial-label-bronze">PUBLICATION — DEMONSTRATION EDITION</p>
                <h2 className="font-serif text-3xl sm:text-5xl text-charcoal">
                  Designers Scribe
                </h2>
                <p className="font-sans text-xs uppercase tracking-[0.18em] text-olive">
                  {featuredArticle.issue}
                </p>
                <p className="font-serif text-xl sm:text-2xl text-charcoal/90 leading-snug">
                  “{featuredArticle.title}”
                </p>
                <p className="font-sans text-sm leading-relaxed text-stone">
                  {featuredArticle.excerpt}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <Button to="/designers-scribe" variant="secondary" withArrow>
                    Read Latest Issue
                  </Button>
                </div>

                {/* Publication Updates Registration */}
                <div className="pt-6 mt-6 border-t border-limestone">
                  <p className="editorial-label mb-3">RECEIVE PUBLICATION UPDATES (SAMPLE)</p>
                  {scribeSubscribed ? (
                    <p className="inline-flex items-center gap-2 text-sm text-olive">
                      <Check className="w-4 h-4" />
                      <span>Thank you. Your demonstration subscription is recorded.</span>
                    </p>
                  ) : (
                    <form onSubmit={handleScribeSubmit} className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        required
                        value={scribeEmail}
                        onChange={(e) => setScribeEmail(e.target.value)}
                        placeholder="Professional email address"
                        aria-label="Professional email address for Designers Scribe"
                        className="flex-1 bg-gallery border border-limestone px-4 py-2.5 text-sm text-charcoal placeholder:text-stone/60"
                      />
                      <Button type="submit" variant="primary" size="sm">
                        Register
                      </Button>
                    </form>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <Link to="/designers-scribe" className="group block overflow-hidden bg-porcelain aspect-[16/11]">
                  <img
                    src={featuredArticle.coverImage}
                    alt="Designers Scribe editorial publication preview"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.9 MEMBERSHIP INVITATION CTA */}
      <section className="relative py-28 sm:py-36 overflow-hidden bg-woodland-deep text-porcelain">
        <img
          src="/images/collection-signature.jpg"
          alt="Original fine art installation in a refined interior"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-woodland-deep/65" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.26em] text-bronze">
            INVITATION TO APPLY
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl leading-[1.1] text-porcelain">
            Your professional relationship with Sheffield begins here.
          </h2>
          <p className="font-sans text-sm sm:text-base leading-relaxed text-porcelain/80 max-w-xl mx-auto">
            Join a community of qualified design professionals with access to distinctive artwork,
            exclusive resources, and professional opportunities.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button to="/apply" variant="light" size="lg" withArrow>
              Apply for Professional Membership
            </Button>
            <Button to="/login" variant="outline-light" size="lg">
              Member Login
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
