import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useEnquiry } from '../app/EnquiryContext';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { ProductCard } from '../components/products/ProductCard';
import { Accordion } from '../components/interactions/Accordion';
import { Lightbox } from '../components/interactions/Lightbox';
import { CABINS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { TESTIMONIALS } from '../data/testimonials';
import { FAQS } from '../data/faqs';
import { GALLERY_ITEMS } from '../data/gallery';
import { DEMO_CONFIG } from '../config/demo';

const StatCounter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCount(target);
      return;
    }
    const start = performance.now();
    const duration = 1200;
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const Home: React.FC = () => {
  useDocumentTitle(
    'Architectural Timber Cabins',
    'Discover thoughtfully designed log cabins, garden offices, summerhouses and residential timber buildings for UK gardens.'
  );

  const reducedMotion = useReducedMotion();
  const { openEnquiry } = useEnquiry();
  const [activeDiscoveryIdx, setActiveDiscoveryIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const featuredCabins = CABINS.filter((c) => c.featured).slice(0, 4);
  const activeCabin = CABINS[activeDiscoveryIdx] || CABINS[0];
  const homeFaqs = FAQS.filter((f) => f.featuredOnHome);
  const previewGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <div className="bg-[#F4F1E9] text-[#252A25]">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-[92vh] lg:h-screen flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#252A25]">
        {/* Background Video / Image Fallback */}
        <div className="absolute inset-0 z-0">
          {!reducedMotion && !videoFailed ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1920&q=85"
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover scale-[1.02]"
            >
              <source
                src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4"
                type="video/mp4"
              />
            </video>
          ) : (
            <img
              src="https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1920&q=85"
              alt="Architectural Nordic timber cabin surrounded by lush greenery"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#252A25]/85 via-[#252A25]/35 to-[#252A25]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B39A78] mb-4">
              Your Space. Your Escape.
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#F4F1E9] leading-[1.05]">
              Beautifully crafted log cabins, made for more than just the garden.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#E5DED0]/90 max-w-xl leading-relaxed">
              Discover thoughtfully designed timber cabins for working, unwinding and creating more
              room for the things you love.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/cabins" variant="light" size="lg" withArrow>
                Explore our cabins
              </Button>
              <Button
                to="/bespoke"
                variant="outline"
                size="lg"
                className="border-[#F4F1E9]/50 text-[#F4F1E9] hover:bg-[#F4F1E9] hover:text-[#252A25]"
              >
                Create your bespoke cabin
              </Button>
            </div>
          </motion.div>

          {/* Bottom markers */}
          <div className="mt-12 pt-6 border-t border-white/15 flex items-center justify-between text-xs text-[#E5DED0]/75">
            <span className="tracking-[0.16em] uppercase">
              UK Importer Concept · Manufactured by {DEMO_CONFIG.manufacturerName}
            </span>
            <a
              href="#approach"
              aria-label="Scroll to brand introduction"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <span className="hidden sm:inline uppercase tracking-[0.16em]">Scroll</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section id="approach" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Field & Forest Approach"
              title="Room to grow into something extraordinary."
              subtitle="We bring Scandinavian-inspired architectural timber buildings to UK gardens—combining calm, natural materials with spaces designed around how you actually live and work."
            />
            <div className="mt-8">
              <Button to="/cabins" variant="primary" withArrow>
                Explore our collection
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-[#E5DED0]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"
                alt="Architectural timber garden room with large glazing"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-8 bg-[#F4F1E9] border border-[#E5DED0] rounded-xl p-5 max-w-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#35483B]">
                Natural Provenance
              </p>
              <p className="mt-1.5 text-sm text-[#252A25] leading-relaxed">
                Slow-grown Nordic spruce and pine, precision-machined in Lithuania by{' '}
                {DEMO_CONFIG.manufacturerName}.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TRUST & MANUFACTURER PROVENANCE */}
      <section className="bg-[#252A25] text-[#F4F1E9] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Manufacturing Partner"
              title="Crafted by Satus Baltic."
              subtitle="Our UK importer concept partners directly with Satus Baltic, an established Lithuanian timber manufacturer."
              light
            />
            <p className="text-xs text-[#E5DED0]/65 max-w-xs leading-relaxed">
              Figures below reflect Satus Baltic&apos;s manufacturing credentials, not UK importer
              installation counts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-8 border-t border-[#E5DED0]/15">
            <div>
              <p className="font-serif text-5xl sm:text-6xl text-[#B39A78]">
                <StatCounter target={3000} suffix="+" />
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.14em] text-[#E5DED0]/85">
                Buildings delivered across Europe
              </p>
            </div>
            <div>
              <p className="font-serif text-5xl sm:text-6xl text-[#B39A78]">
                <StatCounter target={2011} />
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.14em] text-[#E5DED0]/85">
                Manufacturer established in Lithuania
              </p>
            </div>
            <div>
              <p className="font-serif text-5xl sm:text-6xl text-[#B39A78]">FSC®</p>
              <p className="mt-3 text-sm uppercase tracking-[0.14em] text-[#E5DED0]/85">
                Certified Nordic timber sourcing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORY DISCOVERY */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <SectionHeading
            eyebrow="Collections"
            title="Find the space that feels like yours."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {CATEGORIES.map((cat, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <Link
                  key={cat.id}
                  to={`/cabins?category=${encodeURIComponent(cat.filterValue)}`}
                  className={`group relative ${spanClass} min-h-[320px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-[#252A25] flex items-end p-6 sm:p-8`}
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#252A25]/85 via-[#252A25]/25 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                  <div className="relative z-10 max-w-md text-[#F4F1E9]">
                    <h3 className="font-serif text-2xl sm:text-3xl">{cat.title}</h3>
                    <p className="mt-2 text-sm text-[#E5DED0]/90 leading-relaxed">
                      {cat.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#B39A78]">
                      Explore category
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED CABIN COLLECTION */}
      <section className="py-20 sm:py-24 bg-[#E5DED0]/45">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Featured Models"
              title="Discover your next favourite place."
              subtitle="Manufacturer catalogue examples from Satus Baltic, ready to explore in detail."
            />
            <Button to="/cabins" variant="outline" withArrow>
              View all cabins
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCabins.map((cabin) => (
              <ProductCard key={cabin.id} cabin={cabin} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE CABIN DISCOVERY */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <SectionHeading
            eyebrow="Interactive Discovery"
            title="Compare proportions and character."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#E5DED0]">
                <img
                  src={activeCabin.images[0]}
                  alt={activeCabin.name}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              </div>

              {/* Thumbnails */}
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {CABINS.slice(0, 5).map((cabin, idx) => (
                  <button
                    key={cabin.id}
                    type="button"
                    onClick={() => setActiveDiscoveryIdx(idx)}
                    className={`shrink-0 w-24 sm:w-28 aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === activeDiscoveryIdx
                        ? 'border-[#35483B] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={cabin.images[0]}
                      alt={cabin.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#35483B]">
                {activeCabin.category}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#252A25] mt-2">
                {activeCabin.name}
              </h3>
              <div className="mt-4 flex items-center gap-6 text-sm text-[#77786F] border-y border-[#E5DED0] py-3">
                <span>
                  <strong className="text-[#252A25]">
                    {activeCabin.dimensions.width} × {activeCabin.dimensions.depth} m
                  </strong>{' '}
                  footprint
                </span>
                <span>
                  <strong className="text-[#252A25]">{activeCabin.floorArea} m²</strong> floor area
                </span>
              </div>
              <p className="mt-5 text-base text-[#77786F] leading-relaxed">
                {activeCabin.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to={`/cabins/${activeCabin.slug}`} variant="primary" withArrow>
                  View {activeCabin.name}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => openEnquiry(activeCabin.name)}
                >
                  Request quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CRAFTSMANSHIP */}
      <section className="py-20 sm:py-28 bg-[#E5DED0]/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5DED0]">
              <img
                src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85"
                alt="Precision-machined Nordic timber cabin joinery"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <SectionHeading
              eyebrow="Craftsmanship & Materials"
              title="Thoughtfully made. Beautifully built."
              subtitle="Every cabin is manufactured by Satus Baltic in its Lithuanian facility using FSC-certified Nordic spruce and pine."
            />

            <div className="mt-8 space-y-6">
              {[
                {
                  title: 'Precision-machined timber',
                  desc: 'Interlocking corner joints and numbered timber components engineered for clean assembly.',
                },
                {
                  title: 'Carefully considered construction',
                  desc: 'Supplied with detailed manufacturer assembly drawings and double-glazed joinery.',
                },
                {
                  title: 'Designed around the way people use their space',
                  desc: 'From compact garden studios to multi-room residential lodges.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#35483B] text-[#F4F1E9] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-[#252A25]">{item.title}</h4>
                    <p className="mt-1 text-sm text-[#77786F] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BESPOKE EXPERIENCE */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#35483B] text-[#F4F1E9]">
            <div className="lg:col-span-6 min-h-[320px] lg:min-h-[480px] relative">
              <img
                src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=85"
                alt="Bespoke timber garden building"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39A78] mb-3">
                Bespoke Cabins
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1]">
                Have something different in mind?
              </h2>
              <p className="mt-4 text-base text-[#E5DED0]/90 leading-relaxed max-w-md">
                Your garden. Your ideas. A cabin that brings them together. Outline your preferred
                dimensions, glazing, and layout in our interactive wizard.
              </p>
              <div className="mt-8">
                <Button to="/bespoke" variant="light" size="lg" withArrow>
                  Start your bespoke enquiry
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. ORDERING PROCESS */}
      <section className="py-20 sm:py-24 border-t border-[#E5DED0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <SectionHeading
            eyebrow="How It Works"
            title="A calm, guided path from idea to quotation."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Explore and choose',
                desc: 'Browse standard models or share an initial idea for something bespoke.',
              },
              {
                step: '02',
                title: 'Discuss your requirements',
                desc: 'Select dimensions, layout and preferred features. Review the details of your enquiry.',
              },
              {
                step: '03',
                title: 'Quotation and next steps',
                desc: 'Submit your requirements to the UK business for a personalised response.',
              },
            ].map((stage) => (
              <div key={stage.step} className="pt-6 border-t-2 border-[#35483B]">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#B39A78]">
                  STAGE {stage.step}
                </span>
                <h3 className="font-serif text-2xl text-[#252A25] mt-2">{stage.title}</h3>
                <p className="mt-3 text-sm text-[#77786F] leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. GALLERY PREVIEW */}
      <section className="py-20 sm:py-24 bg-[#E5DED0]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Architectural Inspiration"
              title="Spaces shaped by timber and light."
            />
            <Button to="/gallery" variant="outline" withArrow>
              Open full gallery
            </Button>
          </div>

          <div className="masonry-grid">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="masonry-item group block w-full text-left rounded-2xl overflow-hidden bg-[#E5DED0] cursor-pointer"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS (DEMO) */}
      <section className="py-20 sm:py-28 bg-[#252A25] text-[#F4F1E9]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39A78] mb-6">
            Client Stories (Demonstration Content)
          </p>
          <blockquote className="font-serif text-2xl sm:text-4xl leading-snug text-[#F4F1E9]">
            &ldquo;{TESTIMONIALS[testimonialIdx].quote}&rdquo;
          </blockquote>
          <p className="mt-6 text-sm font-medium text-[#E5DED0]">
            {TESTIMONIALS[testimonialIdx].location}
          </p>
          <p className="text-xs text-[#B39A78] mt-1">
            {TESTIMONIALS[testimonialIdx].cabinType}
          </p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              className="w-11 h-11 rounded-full border border-[#E5DED0]/25 flex items-center justify-center hover:bg-[#35483B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              className="w-11 h-11 rounded-full border border-[#E5DED0]/25 flex items-center justify-center hover:bg-[#35483B] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 12. FAQ PREVIEW */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading eyebrow="Questions" title="Frequently asked questions." />
            <Button to="/faq" variant="ghost" withArrow>
              View all FAQs
            </Button>
          </div>
          <Accordion items={homeFaqs} />
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section className="py-20 sm:py-28 bg-[#E5DED0]/60 border-t border-[#E5DED0]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl text-[#252A25] leading-tight">
            Your garden has more potential than you think.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#77786F]">
            Let&apos;s find the right cabin to make the most of it.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/cabins" variant="primary" size="lg" withArrow>
              Explore cabins
            </Button>
            <Button variant="outline" size="lg" onClick={() => openEnquiry()}>
              Talk to our team
            </Button>
          </div>
        </div>
      </section>

      <Lightbox
        images={previewGallery.map((g) => ({
          src: g.image,
          alt: g.title,
          caption: g.caption,
        }))}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
