import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);
  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;

  const handlePrev = () => {
    if (currentIndex === null) return;
    onChangeIndex((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (currentIndex === null) return;
    onChangeIndex((currentIndex + 1) % images.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, currentIndex, images.length]);

  return (
    <AnimatePresence>
      {isOpen && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] bg-[#252A25]/95 text-[#F4F1E9] flex flex-col justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (diff > 50) handlePrev();
            if (diff < -50) handleNext();
            touchStartX.current = null;
          }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.18em] uppercase text-[#E5DED0]/80 tabular-nums">
              {currentIndex + 1} / {images.length}
            </span>
            <button
              onClick={onClose}
              aria-label="Close image viewer"
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main image */}
          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-2 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={images[currentIndex].src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              className="max-h-[75vh] max-w-full object-contain rounded-lg"
            />

            <button
              onClick={handleNext}
              aria-label="Next image"
              className="hidden sm:flex absolute right-2 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption + mobile controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto w-full">
            <p className="text-sm text-[#E5DED0]/90 text-center sm:text-left">
              {images[currentIndex].caption || images[currentIndex].alt}
            </p>
            <div className="flex sm:hidden items-center gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous image"
                className="px-4 py-2 rounded-full bg-white/10 text-xs"
              >
                Prev
              </button>
              <button
                onClick={handleNext}
                aria-label="Next image"
                className="px-4 py-2 rounded-full bg-white/10 text-xs"
              >
                Next
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
