import React, { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';
import { Lightbox } from '../components/interactions/Lightbox';

export const Gallery: React.FC = () => {
  useDocumentTitle(
    'Gallery',
    'Architectural inspiration: exterior views, garden offices, summerhouses, interiors, and Nordic timber details.'
  );

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      <section className="py-12 sm:py-16 border-b border-[#E5DED0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35483B] mb-3">
            Inspiration
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#252A25]">
            Architectural Gallery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77786F] max-w-2xl">
            Explore exterior elevations, warm timber interiors, and garden settings. Click any
            photograph to open the full-screen viewer.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer min-h-[40px] ${
                  activeCategory === cat
                    ? 'bg-[#35483B] text-[#F4F1E9]'
                    : 'bg-white border border-[#E5DED0] text-[#252A25] hover:border-[#35483B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="masonry-grid">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="masonry-item group block w-full text-left rounded-2xl overflow-hidden bg-white border border-[#E5DED0] cursor-pointer"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B39A78]">
                    {item.category}
                  </span>
                  <h2 className="font-serif text-lg text-[#252A25] mt-1">{item.title}</h2>
                  <p className="text-xs text-[#77786F] mt-1">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={filtered.map((g) => ({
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
