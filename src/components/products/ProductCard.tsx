import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ArrowUpRight } from 'lucide-react';
import type { Cabin } from '../../data/products';
import { useEnquiry } from '../../app/EnquiryContext';

interface ProductCardProps {
  cabin: Cabin;
  onQuickView?: (cabin: Cabin) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ cabin, onQuickView }) => {
  const { favourites, toggleFavourite } = useEnquiry();
  const isFav = favourites.includes(cabin.id);
  const secondaryImage = cabin.images[1];

  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E5DED0]/80 transition-all duration-300 hover:border-[#B39A78]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E5DED0]">
        <Link to={`/cabins/${cabin.slug}`} className="block w-full h-full">
          <img
            src={cabin.images[0]}
            alt={`${cabin.name} — ${cabin.category}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${cabin.name} alternate view`}
              loading="lazy"
              className="hidden sm:block absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F4F1E9]/95 text-[#252A25] text-[11px] font-medium tracking-wide">
            {cabin.category}
          </span>
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-2">
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(cabin)}
              aria-label={`Quick view ${cabin.name}`}
              className="w-9 h-9 rounded-full bg-[#F4F1E9]/95 text-[#252A25] hover:bg-[#35483B] hover:text-[#F4F1E9] transition-colors flex items-center justify-center cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleFavourite(cabin.id)}
            aria-label={isFav ? `Remove ${cabin.name} from favourites` : `Save ${cabin.name} to favourites`}
            aria-pressed={isFav}
            className={`w-9 h-9 rounded-full transition-colors flex items-center justify-center cursor-pointer ${
              isFav
                ? 'bg-[#35483B] text-[#F4F1E9]'
                : 'bg-[#F4F1E9]/95 text-[#252A25] hover:bg-[#35483B] hover:text-[#F4F1E9]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <Link to={`/cabins/${cabin.slug}`}>
              <h3 className="font-serif text-2xl text-[#252A25] group-hover:text-[#35483B] transition-colors">
                {cabin.name}
              </h3>
            </Link>
            <span className="text-xs font-medium text-[#77786F] tabular-nums">
              {cabin.floorArea} m²
            </span>
          </div>

          <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#B39A78] font-semibold">
            {cabin.dimensions.width} × {cabin.dimensions.depth} m
          </p>

          <p className="mt-3 text-sm text-[#77786F] leading-relaxed line-clamp-2">
            {cabin.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E5DED0]/70 flex items-center justify-between">
          <Link
            to={`/cabins/${cabin.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#35483B] group-hover:text-[#252A25] transition-colors"
          >
            <span>Explore cabin</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <span className="text-[11px] text-[#77786F]">Request a quote</span>
        </div>
      </div>
    </article>
  );
};
