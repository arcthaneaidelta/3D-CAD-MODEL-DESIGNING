import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { ImageLightbox } from '../../components/common/ImageLightbox';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

const CATEGORIES = ['All', 'Abstract', 'Contemporary', 'Nature-inspired', 'Figurative', 'Decorative'];

export const CollectionsPage: React.FC = () => {
  const { collections, artworks } = useDemo();
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'title'>('newest');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredArtworks = useMemo(() => {
    return artworks
      .filter((art) => {
        if (selectedCollection !== 'all' && art.collectionSlug !== selectedCollection) return false;
        if (selectedCategory !== 'All' && art.category !== selectedCategory) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          return (
            art.title.toLowerCase().includes(q) ||
            art.collectionName.toLowerCase().includes(q) ||
            art.style.toLowerCase().includes(q) ||
            art.medium.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) =>
        sortBy === 'newest'
          ? b.introducedDate.localeCompare(a.introducedDate)
          : a.title.localeCompare(b.title)
      );
  }, [artworks, selectedCollection, selectedCategory, search, sortBy]);

  return (
    <PublicLayout>
      {/* Header */}
      <section className="py-20 sm:py-24 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl space-y-5">
            <p className="editorial-label-bronze">PREMIER SIGNATURE COLLECTIONS</p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] text-charcoal">
              Curated original artwork for discerning interiors.
            </h1>
            <p className="font-sans text-sm sm:text-base leading-relaxed text-stone">
              Explore our four demonstration collections below. Approved professional members gain
              access to full specifications, trade pricing tiers, high-resolution files, and
              project curation tools inside the Member Portal.
            </p>
          </div>
        </div>
      </section>

      {/* Four Collections Strip */}
      <section className="py-14 bg-ivory border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((col) => (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                className="group bg-gallery border border-limestone overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-porcelain">
                  <img
                    src={col.heroImage}
                    alt={col.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="editorial-label mb-1">{col.category}</p>
                    <h2 className="font-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                      {col.name}
                    </h2>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-olive">
                    <span>View Exhibition</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Artwork Gallery */}
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-limestone">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 font-sans text-xs uppercase tracking-[0.14em] border transition-colors ${
                    selectedCategory === cat
                      ? 'bg-olive text-porcelain border-olive'
                      : 'bg-gallery text-charcoal/80 border-limestone hover:border-charcoal'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:flex-initial sm:w-60">
                <Search className="w-4 h-4 text-stone absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search artworks..."
                  aria-label="Search artworks"
                  className="w-full bg-gallery border border-limestone pl-10 pr-4 py-2 text-sm text-charcoal"
                />
              </div>

              <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                aria-label="Filter by collection"
                className="bg-gallery border border-limestone px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-charcoal"
              >
                <option value="all">All Collections</option>
                {collections.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'title')}
                aria-label="Sort artworks"
                className="bg-gallery border border-limestone px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-charcoal"
              >
                <option value="newest">Sort: Newest</option>
                <option value="title">Sort: Alphabetical</option>
              </select>
            </div>
          </div>

          <p className="mt-6 text-xs text-stone">
            Showing {filteredArtworks.length} demonstration artwork{filteredArtworks.length === 1 ? '' : 's'}.
          </p>

          {filteredArtworks.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <p className="font-serif text-2xl text-charcoal">No artworks match your filter.</p>
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedCollection('all');
                  setSearch('');
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredArtworks.map((art, idx) => (
                <article key={art.id} className="group">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="w-full text-left block overflow-hidden bg-ivory aspect-[4/3]"
                  >
                    <img
                      src={art.image}
                      alt={art.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  </button>
                  <div className="mt-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="editorial-label">{art.collectionName}</p>
                      <span className="font-sans text-[11px] text-bronze">{art.category}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-charcoal">{art.title}</h3>
                    <p className="font-sans text-xs text-stone">{art.dimensions} · {art.style}</p>
                    <div className="pt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="link-underline font-sans text-xs uppercase tracking-[0.16em] text-olive"
                      >
                        Inspect Artwork
                      </button>
                      <Link
                        to={`/collections/${art.collectionSlug}`}
                        className="font-sans text-xs text-stone hover:text-charcoal"
                      >
                        Collection →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ImageLightbox
        artworks={filteredArtworks}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PublicLayout>
  );
};
