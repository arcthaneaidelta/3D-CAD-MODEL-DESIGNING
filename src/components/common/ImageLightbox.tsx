import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Artwork } from '../../types';

interface ImageLightboxProps {
  artworks: Artwork[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  artworks,
  currentIndex,
  onClose,
  onNavigate
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    if (currentIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % artworks.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + artworks.length) % artworks.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, artworks.length, onClose, onNavigate]);

  if (currentIndex === null || !artworks[currentIndex]) return null;
  const art = artworks[currentIndex];

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-woodland-deep/95 text-porcelain"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing ${art.title}`}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-porcelain/15">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-sage">
            {art.collectionName} — {currentIndex + 1} / {artworks.length}
          </p>
          <p className="font-serif text-xl text-porcelain">{art.title}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            className="p-2 border border-porcelain/20 hover:border-porcelain/60 transition-colors"
          >
            {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="p-2 border border-porcelain/20 hover:border-porcelain/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 flex items-center justify-center overflow-auto p-6 sm:p-12">
        {artworks.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + artworks.length) % artworks.length)}
            aria-label="Previous artwork"
            className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-10 p-3 bg-woodland/80 border border-porcelain/20 hover:border-porcelain/60 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={art.image}
          alt={art.title}
          onClick={() => setZoomed((z) => !z)}
          className={`transition-transform duration-500 ease-out cursor-zoom-in select-none ${
            zoomed
              ? 'max-w-none w-[125vw] sm:w-[95vw] cursor-zoom-out'
              : 'max-h-[72vh] max-w-full object-contain'
          }`}
        />

        {artworks.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % artworks.length)}
            aria-label="Next artwork"
            className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 p-3 bg-woodland/80 border border-porcelain/20 hover:border-porcelain/60 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="px-6 py-4 border-t border-porcelain/15 flex flex-wrap items-center justify-between gap-2 text-xs text-porcelain/75">
        <span>{art.medium}</span>
        <span>{art.dimensions}</span>
      </div>
    </div>
  );
};
