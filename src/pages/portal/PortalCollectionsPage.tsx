import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, Grid, List, Search } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { useDemo } from '../../context/DemoContext';

const CATEGORIES = ['All', 'Abstract', 'Contemporary', 'Nature-inspired', 'Figurative', 'Decorative'];

export const PortalCollectionsPage: React.FC = () => {
  const { collections, artworks, savedArtworkIds, toggleSaveArtwork, currentUser } = useDemo();
  const [searchParams] = useSearchParams();
  const initialCol = searchParams.get('collection') || 'all';

  const [selectedCollection, setSelectedCollection] = useState(initialCol);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'title'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const discount = currentUser?.tradeDiscount ?? 35;

  const filtered = useMemo(() => {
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
    <PortalLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">EXCLUSIVE MEMBER CATALOG</p>
          <h1 className="font-serif text-4xl text-charcoal">Premier Signature Collections</h1>
          <p className="text-sm text-stone">
            Browse curated works, save selections to your studio shortlist, or add directly to
            client projects. Illustrative trade pricing reflects your {discount}% privilege.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.12em] border transition-colors ${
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
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search className="w-4 h-4 text-stone absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search artwork..."
                className="w-full bg-gallery border border-limestone pl-9 pr-3 py-2 text-sm"
              />
            </div>

            <select
              value={selectedCollection}
              onChange={(e) => setSelectedCollection(e.target.value)}
              aria-label="Collection filter"
              className="bg-gallery border border-limestone px-3 py-2 text-xs uppercase tracking-[0.1em]"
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
              aria-label="Sort order"
              className="bg-gallery border border-limestone px-3 py-2 text-xs uppercase tracking-[0.1em]"
            >
              <option value="newest">Newest</option>
              <option value="title">A–Z</option>
            </select>

            <div className="flex border border-limestone bg-gallery">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 ${viewMode === 'grid' ? 'bg-olive text-porcelain' : 'text-stone'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-2 ${viewMode === 'list' ? 'bg-olive text-porcelain' : 'text-stone'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">
            {filtered.map((art) => {
              const saved = savedArtworkIds.includes(art.id);
              const tradePrice = Math.round(art.illustrativeListPrice * (1 - discount / 100));
              return (
                <article key={art.id} className="group bg-gallery border border-limestone flex flex-col">
                  <div className="relative overflow-hidden aspect-[4/3] bg-ivory">
                    <Link to={`/portal/artwork/${art.id}`} className="block w-full h-full">
                      <img
                        src={art.image}
                        alt={art.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaveArtwork(art.id)}
                      aria-label={saved ? 'Remove from saved artwork' : 'Save artwork'}
                      className={`absolute top-3 right-3 p-2.5 border transition-colors ${
                        saved
                          ? 'bg-olive text-porcelain border-olive'
                          : 'bg-porcelain/90 text-charcoal border-limestone hover:bg-gallery'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="editorial-label">{art.collectionName}</p>
                      <Link to={`/portal/artwork/${art.id}`}>
                        <h2 className="font-serif text-2xl text-charcoal mt-1 group-hover:text-olive transition-colors">
                          {art.title}
                        </h2>
                      </Link>
                      <p className="text-xs text-stone mt-1">
                        {art.dimensions} · {art.category}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-limestone flex items-center justify-between">
                      <div className="text-xs">
                        <span className="text-stone line-through mr-2">
                          ${art.illustrativeListPrice.toLocaleString()}
                        </span>
                        <span className="font-medium text-olive">
                          ${tradePrice.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-stone ml-1">(Sample Trade)</span>
                      </div>
                      <Link
                        to={`/portal/artwork/${art.id}`}
                        className="text-xs uppercase tracking-[0.14em] text-charcoal hover:text-olive"
                      >
                        Details →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-gallery border border-limestone divide-y divide-limestone">
            {filtered.map((art) => {
              const saved = savedArtworkIds.includes(art.id);
              const tradePrice = Math.round(art.illustrativeListPrice * (1 - discount / 100));
              return (
                <div
                  key={art.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <Link
                      to={`/portal/artwork/${art.id}`}
                      className="w-24 h-18 aspect-[4/3] overflow-hidden bg-ivory shrink-0"
                    >
                      <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                    </Link>
                    <div>
                      <p className="editorial-label">{art.collectionName}</p>
                      <Link
                        to={`/portal/artwork/${art.id}`}
                        className="font-serif text-xl text-charcoal hover:text-olive"
                      >
                        {art.title}
                      </Link>
                      <p className="text-xs text-stone">
                        {art.dimensions} · {art.medium}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right text-xs">
                      <p className="text-olive font-medium">${tradePrice.toLocaleString()} Trade</p>
                      <p className="text-stone line-through">
                        ${art.illustrativeListPrice.toLocaleString()} List
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveArtwork(art.id)}
                      aria-label="Save artwork"
                      className={`p-2 border ${
                        saved ? 'bg-olive text-porcelain border-olive' : 'border-limestone text-charcoal'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                    <Link
                      to={`/portal/artwork/${art.id}`}
                      className="px-3.5 py-2 border border-limestone text-xs uppercase tracking-[0.12em] hover:border-charcoal"
                    >
                      View
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PortalLayout>
  );
};
