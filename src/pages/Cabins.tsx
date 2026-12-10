import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CABINS, type Cabin, type CabinCategory, type CabinShape } from '../data/products';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ProductCard } from '../components/products/ProductCard';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import { useEnquiry } from '../app/EnquiryContext';

type AreaFilter = 'All' | 'Under 25 m²' | '25–60 m²' | 'Over 60 m²';
type RoomsFilter = 'All' | 'One' | 'Three' | 'Five or more';
type TerraceFilter = 'All' | 'Yes' | 'No';
type SortOption = 'name-asc' | 'area-asc' | 'area-desc';

export const Cabins: React.FC = () => {
  useDocumentTitle(
    'Our Cabins',
    'Browse our collection of Scandinavian-inspired log cabins, garden offices, summerhouses, and residential timber buildings.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const { openEnquiry } = useEnquiry();

  const initialCategory = (searchParams.get('category') as CabinCategory | 'All') || 'All';
  const [category, setCategory] = useState<CabinCategory | 'All'>(initialCategory);
  const [areaFilter, setAreaFilter] = useState<AreaFilter>('All');
  const [roomsFilter, setRoomsFilter] = useState<RoomsFilter>('All');
  const [terraceFilter, setTerraceFilter] = useState<TerraceFilter>('All');
  const [shapeFilter, setShapeFilter] = useState<CabinShape | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [quickViewCabin, setQuickViewCabin] = useState<Cabin | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') as CabinCategory | null;
    if (paramCat) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const resetFilters = () => {
    setCategory('All');
    setAreaFilter('All');
    setRoomsFilter('All');
    setTerraceFilter('All');
    setShapeFilter('All');
    setSearchQuery('');
    setSearchParams({});
  };

  const filteredCabins = useMemo(() => {
    return CABINS.filter((cabin) => {
      if (category !== 'All' && cabin.category !== category) return false;
      if (areaFilter === 'Under 25 m²' && cabin.floorArea >= 25) return false;
      if (areaFilter === '25–60 m²' && (cabin.floorArea < 25 || cabin.floorArea > 60)) return false;
      if (areaFilter === 'Over 60 m²' && cabin.floorArea <= 60) return false;

      if (roomsFilter === 'One' && cabin.specifications.rooms !== 1) return false;
      if (roomsFilter === 'Three' && cabin.specifications.rooms !== 3) return false;
      if (roomsFilter === 'Five or more' && (cabin.specifications.rooms ?? 0) < 5) return false;

      if (terraceFilter === 'Yes' && !cabin.specifications.terrace) return false;
      if (terraceFilter === 'No' && cabin.specifications.terrace) return false;

      if (shapeFilter !== 'All' && cabin.specifications.shape !== shapeFilter) return false;

      if (
        searchQuery.trim() &&
        !cabin.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'area-asc') return a.floorArea - b.floorArea;
      return b.floorArea - a.floorArea;
    });
  }, [category, areaFilter, roomsFilter, terraceFilter, shapeFilter, searchQuery, sortBy]);

  const activeChips: { label: string; clear: () => void }[] = [];
  if (category !== 'All') activeChips.push({ label: category, clear: () => setCategory('All') });
  if (areaFilter !== 'All') activeChips.push({ label: areaFilter, clear: () => setAreaFilter('All') });
  if (roomsFilter !== 'All')
    activeChips.push({ label: `${roomsFilter} zone(s)`, clear: () => setRoomsFilter('All') });
  if (terraceFilter !== 'All')
    activeChips.push({ label: `Terrace: ${terraceFilter}`, clear: () => setTerraceFilter('All') });
  if (shapeFilter !== 'All')
    activeChips.push({ label: shapeFilter, clear: () => setShapeFilter('All') });
  if (searchQuery.trim())
    activeChips.push({ label: `"${searchQuery.trim()}"`, clear: () => setSearchQuery('') });

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      {/* Catalogue Hero */}
      <section className="py-12 sm:py-16 border-b border-[#E5DED0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Our Cabins' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#252A25]">
                Find your kind of space.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#77786F] max-w-xl leading-relaxed">
                From a quiet garden retreat to a fully considered timber home, discover a
                collection of spaces designed around life.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#35483B]">
                Showing {filteredCabins.length} of {CABINS.length} models
              </p>
              <p className="mt-1 text-xs text-[#77786F]">
                Satus Baltic manufacturer catalogue examples
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-8 border-b border-[#E5DED0] bg-[#E5DED0]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#77786F] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by model name (e.g. Avila, Brenzo)..."
                aria-label="Search cabins by model name"
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#E5DED0] text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none min-h-[44px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E5DED0] text-sm font-medium min-h-[44px] cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
              </button>

              <label htmlFor="sort-cabins" className="sr-only">
                Sort cabins
              </label>
              <select
                id="sort-cabins"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-4 py-2.5 rounded-full bg-white border border-[#E5DED0] text-sm text-[#252A25] focus:border-[#35483B] focus:outline-none min-h-[44px]"
              >
                <option value="name-asc">Sort: Name (A–Z)</option>
                <option value="area-asc">Sort: Floor area (Smallest)</option>
                <option value="area-desc">Sort: Floor area (Largest)</option>
              </select>
            </div>
          </div>

          {/* Filter Dropdowns */}
          <div
            className={`${
              showMobileFilters ? 'grid' : 'hidden lg:grid'
            } grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4 pt-4 border-t border-[#E5DED0]/70`}
          >
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value as CabinCategory | 'All')}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#E5DED0] text-sm min-h-[44px]"
            >
              <option value="All">Category: All</option>
              <option value="Garden Cabin">Garden Cabin</option>
              <option value="Office">Office</option>
              <option value="Summerhouse">Summerhouse</option>
              <option value="Residential">Residential</option>
            </select>

            <select
              aria-label="Filter by floor area"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value as AreaFilter)}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#E5DED0] text-sm min-h-[44px]"
            >
              <option value="All">Floor area: All</option>
              <option value="Under 25 m²">Under 25 m²</option>
              <option value="25–60 m²">25–60 m²</option>
              <option value="Over 60 m²">Over 60 m²</option>
            </select>

            <select
              aria-label="Filter by rooms or zones"
              value={roomsFilter}
              onChange={(e) => setRoomsFilter(e.target.value as RoomsFilter)}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#E5DED0] text-sm min-h-[44px]"
            >
              <option value="All">Zones / Rooms: All</option>
              <option value="One">One</option>
              <option value="Three">Three</option>
              <option value="Five or more">Five or more</option>
            </select>

            <select
              aria-label="Filter by terrace"
              value={terraceFilter}
              onChange={(e) => setTerraceFilter(e.target.value as TerraceFilter)}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#E5DED0] text-sm min-h-[44px]"
            >
              <option value="All">Terrace: Any</option>
              <option value="Yes">With Terrace</option>
              <option value="No">Without Terrace</option>
            </select>

            <select
              aria-label="Filter by shape"
              value={shapeFilter}
              onChange={(e) => setShapeFilter(e.target.value as CabinShape | 'All')}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#E5DED0] text-sm min-h-[44px]"
            >
              <option value="All">Shape: All</option>
              <option value="Traditional">Traditional</option>
              <option value="Modern">Modern</option>
              <option value="L-shaped">L-shaped</option>
            </select>
          </div>

          {/* Active filter chips */}
          {activeChips.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#35483B] text-[#F4F1E9] text-xs font-medium cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-[#35483B] underline underline-offset-4 ml-2 cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          {filteredCabins.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-[#E5DED0] p-8">
              <h2 className="font-serif text-3xl text-[#252A25]">No matching cabins found</h2>
              <p className="mt-2 text-sm text-[#77786F]">
                Try adjusting your filters or clearing your search query.
              </p>
              <div className="mt-6">
                <Button onClick={resetFilters} variant="primary">
                  Reset all filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredCabins.map((cabin) => (
                <ProductCard
                  key={cabin.id}
                  cabin={cabin}
                  onQuickView={(c) => setQuickViewCabin(c)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick View Modal */}
      <Modal
        isOpen={!!quickViewCabin}
        onClose={() => setQuickViewCabin(null)}
        title={quickViewCabin?.name}
        maxWidth="max-w-4xl"
      >
        {quickViewCabin && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E5DED0]">
              <img
                src={quickViewCabin.images[0]}
                alt={quickViewCabin.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#35483B]">
                  {quickViewCabin.category}
                </p>
                <div className="mt-3 flex gap-6 text-sm border-y border-[#E5DED0] py-3">
                  <span>
                    <strong>
                      {quickViewCabin.dimensions.width} × {quickViewCabin.dimensions.depth} m
                    </strong>
                  </span>
                  <span>
                    <strong>{quickViewCabin.floorArea} m²</strong>
                  </span>
                  <span>
                    <strong>{quickViewCabin.specifications.shape}</strong>
                  </span>
                </div>
                <p className="mt-4 text-sm text-[#77786F] leading-relaxed">
                  {quickViewCabin.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/cabins/${quickViewCabin.slug}`}
                  onClick={() => setQuickViewCabin(null)}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#35483B] text-[#F4F1E9] text-sm font-medium hover:bg-[#252A25] transition-colors"
                >
                  View full details
                </Link>
                <Button
                  variant="outline"
                  onClick={() => {
                    const name = quickViewCabin.name;
                    setQuickViewCabin(null);
                    openEnquiry(name);
                  }}
                >
                  Request a quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
