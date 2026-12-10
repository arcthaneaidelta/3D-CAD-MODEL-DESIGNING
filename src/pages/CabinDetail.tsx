import React, { Suspense, lazy, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Camera, ChevronLeft, ChevronRight, Expand, Heart } from 'lucide-react';
import { CABINS } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useEnquiry } from '../app/EnquiryContext';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Button } from '../components/common/Button';
import { ProductCard } from '../components/products/ProductCard';
import { Lightbox } from '../components/interactions/Lightbox';

const ProductViewer3D = lazy(() =>
  import('../components/products/ProductViewer3D').then((m) => ({ default: m.ProductViewer3D }))
);

export const CabinDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const cabin = CABINS.find((c) => c.slug === slug);
  const { openEnquiry, favourites, toggleFavourite } = useEnquiry();

  const [viewMode, setViewMode] = useState<'photos' | '3d'>('photos');
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useDocumentTitle(
    cabin ? `${cabin.name} — ${cabin.category}` : 'Cabin Not Found',
    cabin?.shortDescription
  );

  if (!cabin) {
    return (
      <div className="pt-[76px] min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#F4F1E9]">
        <h1 className="font-serif text-4xl text-[#252A25]">Cabin not found</h1>
        <p className="mt-3 text-sm text-[#77786F]">
          The cabin model you are looking for is not in our demonstration catalogue.
        </p>
        <div className="mt-6">
          <Button to="/cabins" variant="primary">
            Back to all cabins
          </Button>
        </div>
      </div>
    );
  }

  const isFav = favourites.includes(cabin.id);
  const related = CABINS.filter((c) => c.id !== cabin.id)
    .sort((a) => (a.category === cabin.category ? -1 : 1))
    .slice(0, 3);

  const specRows = [
    { label: 'External dimensions', value: `${cabin.dimensions.width} × ${cabin.dimensions.depth} m` },
    { label: 'Floor area', value: `${cabin.floorArea} m²` },
    { label: 'Wall thickness', value: cabin.specifications.wallThickness || 'Confirm specification' },
    { label: 'Roof details', value: cabin.specifications.roof || 'Confirm specification' },
    {
      label: 'Rooms / zones',
      value: cabin.specifications.rooms ? `${cabin.specifications.rooms}` : 'Confirm specification',
    },
    { label: 'Terrace', value: cabin.specifications.terrace ? 'Included' : 'No' },
    { label: 'Architectural shape', value: cabin.specifications.shape },
    { label: 'Windows', value: cabin.specifications.windows || 'Confirm specification' },
    { label: 'Doors', value: cabin.specifications.doors || 'Confirm specification' },
    { label: 'Timber', value: cabin.specifications.timber || 'FSC-certified Nordic spruce' },
  ];

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-14">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Our Cabins', to: '/cabins' },
            { label: cabin.name },
          ]}
        />

        {/* Header & Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#35483B]">
              {cabin.category}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#252A25] mt-2">
              {cabin.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#77786F]">
              {cabin.dimensions.width} × {cabin.dimensions.depth} m · {cabin.floorArea} m² ·
              Satus Baltic catalogue model
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full bg-[#E5DED0]/70 p-1">
              <button
                type="button"
                onClick={() => setViewMode('photos')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'photos'
                    ? 'bg-[#35483B] text-[#F4F1E9]'
                    : 'text-[#252A25] hover:text-[#35483B]'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Photographs</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-[#35483B] text-[#F4F1E9]'
                    : 'text-[#252A25] hover:text-[#35483B]'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>3D Explorer</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleFavourite(cabin.id)}
              aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isFav
                  ? 'bg-[#35483B] border-[#35483B] text-[#F4F1E9]'
                  : 'border-[#E5DED0] bg-white text-[#252A25] hover:border-[#35483B]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
            </button>

            <Button onClick={() => openEnquiry(cabin.name)} variant="primary" withArrow>
              Request quotation
            </Button>
          </div>
        </div>

        {/* Media Stage: Photos or 3D */}
        {viewMode === 'photos' ? (
          <div>
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#E5DED0]">
              <img
                src={cabin.images[activeImgIdx]}
                alt={`${cabin.name} view ${activeImgIdx + 1}`}
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx(activeImgIdx)}
                aria-label="Open fullscreen gallery"
                className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 text-[#252A25] hover:bg-[#35483B] hover:text-white transition-colors cursor-pointer"
              >
                <Expand className="w-4 h-4" />
              </button>

              {cabin.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setActiveImgIdx(
                        (prev) => (prev - 1 + cabin.images.length) % cabin.images.length
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#252A25] hover:bg-[#35483B] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() => setActiveImgIdx((prev) => (prev + 1) % cabin.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#252A25] hover:bg-[#35483B] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#252A25]/75 text-[#F4F1E9] text-xs tabular-nums">
                {activeImgIdx + 1} / {cabin.images.length}
              </span>
            </div>

            {cabin.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {cabin.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`shrink-0 w-24 sm:w-32 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === activeImgIdx
                        ? 'border-[#35483B] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="aspect-[16/10] rounded-2xl bg-[#E5DED0]/50 flex items-center justify-center text-xs uppercase tracking-[0.18em] text-[#77786F]">
                Initializing 3D Explorer...
              </div>
            }
          >
            <ProductViewer3D
              cabinName={cabin.name}
              width={cabin.dimensions.width}
              depth={cabin.dimensions.depth}
              hasTerrace={cabin.specifications.terrace}
              fallbackImage={cabin.images[0]}
            />
          </Suspense>
        )}

        {/* Description & Specifications */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl text-[#252A25]">About the {cabin.name}</h2>
            <p className="mt-4 text-base text-[#77786F] leading-relaxed">{cabin.description}</p>

            <div className="mt-8 p-6 rounded-2xl bg-[#35483B] text-[#F4F1E9]">
              <h3 className="font-serif text-2xl">Interested in the {cabin.name}?</h3>
              <p className="mt-2 text-sm text-[#E5DED0]/85 leading-relaxed">
                Tell us a little about your project and we&apos;ll help you take the next step.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button onClick={() => openEnquiry(cabin.name)} variant="light" withArrow>
                  Request a quote
                </Button>
                <Link
                  to="/bespoke"
                  className="inline-flex items-center px-4 py-2.5 text-xs font-medium text-[#E5DED0] underline underline-offset-4 hover:text-white"
                >
                  Or customise this layout
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl text-[#252A25] mb-6">Specifications</h2>
            <div className="bg-white rounded-2xl border border-[#E5DED0] divide-y divide-[#E5DED0]">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <span className="text-[#77786F]">{row.label}</span>
                  <span className="font-medium text-[#252A25]">{row.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#77786F]">
              Catalogue specifications are provided as a guide and are confirmed by the UK importer
              at quotation stage.
            </p>
          </div>
        </div>

        {/* Related Cabins */}
        <div className="mt-20 pt-14 border-t border-[#E5DED0]">
          <h2 className="font-serif text-3xl text-[#252A25] mb-8">Related cabins</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} cabin={item} />
            ))}
          </div>
        </div>
      </div>

      <Lightbox
        images={cabin.images.map((src, i) => ({
          src,
          alt: `${cabin.name} — view ${i + 1}`,
        }))}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
