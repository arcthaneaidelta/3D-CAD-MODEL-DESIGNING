import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onMouseLeave={onClose}
          className="hidden lg:block fixed top-[76px] left-0 right-0 z-40 bg-[#F4F1E9] border-b border-[#E5DED0] shadow-sm"
        >
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-5 gap-6">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/cabins?category=${encodeURIComponent(cat.filterValue)}`}
                  onClick={onClose}
                  className="group block"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E5DED0] mb-3">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-lg text-[#252A25] group-hover:text-[#35483B] transition-colors">
                      {cat.title}
                    </h4>
                    <ArrowUpRight className="w-4 h-4 text-[#77786F] group-hover:text-[#35483B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-1 text-xs text-[#77786F] leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </Link>
              ))}

              {/* Bespoke Cabins card */}
              <Link
                to="/bespoke"
                onClick={onClose}
                className="group flex flex-col justify-between rounded-xl bg-[#35483B] text-[#F4F1E9] p-5 hover:bg-[#252A25] transition-colors"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B39A78]">
                    Tailored Design
                  </p>
                  <h4 className="font-serif text-xl mt-2">Bespoke Cabins</h4>
                  <p className="mt-2 text-xs text-[#E5DED0]/85 leading-relaxed">
                    Configure dimensions, glazing, and layout ideas for a custom timber building.
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#B39A78]">
                  <span>Start enquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
