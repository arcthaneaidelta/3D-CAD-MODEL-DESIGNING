import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { ImageLightbox } from '../../components/common/ImageLightbox';
import { useDemo } from '../../context/DemoContext';

export const CollectionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { collections, artworks } = useDemo();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const collection = collections.find((c) => c.slug === slug) ?? collections[0];
  const collectionArtworks = artworks.filter((a) => a.collectionSlug === collection.slug);
  const related = collections.filter((c) => c.slug !== collection.slug).slice(0, 3);

  return (
    <PublicLayout>
      {/* Exhibition Hero */}
      <section className="py-14 sm:py-20 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-stone hover:text-charcoal mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Collections</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="editorial-label-bronze">{collection.category}</p>
              <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] text-charcoal">
                {collection.name}
              </h1>
              <p className="font-serif text-xl text-charcoal/80">{collection.subtitle}</p>
              <p className="font-sans text-sm sm:text-base leading-relaxed text-stone">
                {collection.description}
              </p>
              <p className="font-sans text-xs text-stone/80 border-l-2 border-bronze pl-4">
                {collection.editorialNote}
              </p>
              <div className="pt-3 flex flex-wrap gap-4">
                <Button to="/login" variant="primary" withArrow>
                  Access Member Specifications
                </Button>
                <Button to="/contact" variant="secondary">
                  Professional Inquiry
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden aspect-[16/11] bg-ivory">
              <img
                src={collection.heroImage}
                alt={collection.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collection Exhibition Gallery */}
      <section className="py-20 bg-ivory border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="mb-12">
            <p className="editorial-label-bronze mb-2">EXHIBITION WORKS</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Selected Works in {collection.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {collectionArtworks.map((art, idx) => (
              <article key={art.id} className="bg-gallery border border-limestone">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full block overflow-hidden aspect-[4/3] bg-porcelain"
                >
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </button>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl text-charcoal">{art.title}</h3>
                    <span className="editorial-label">{art.category}</span>
                  </div>
                  <p className="font-sans text-sm text-stone leading-relaxed">{art.description}</p>
                  <div className="pt-3 border-t border-limestone grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal/80">
                    <p>
                      <span className="text-stone">Dimensions:</span> {art.dimensions}
                    </p>
                    <p>
                      <span className="text-stone">Medium:</span> {art.medium}
                    </p>
                  </div>
                  <div className="pt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="link-underline font-sans text-xs uppercase tracking-[0.16em] text-olive"
                    >
                      Open Fullscreen View
                    </button>
                    <Link
                      to="/login"
                      className="font-sans text-xs uppercase tracking-[0.14em] text-stone hover:text-charcoal"
                    >
                      Trade Pricing in Portal →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Collections */}
      <section className="py-20 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <p className="editorial-label-bronze mb-3">CONTINUE EXPLORING</p>
          <h2 className="font-serif text-3xl text-charcoal mb-10">Related Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((col) => (
              <Link key={col.slug} to={`/collections/${col.slug}`} className="group block">
                <div className="overflow-hidden aspect-[4/3] bg-ivory">
                  <img
                    src={col.heroImage}
                    alt={col.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="editorial-label">{col.category}</p>
                    <h3 className="font-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                      {col.name}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-olive transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ImageLightbox
        artworks={collectionArtworks}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PublicLayout>
  );
};
