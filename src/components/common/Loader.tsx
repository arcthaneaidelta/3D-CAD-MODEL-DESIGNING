import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const Loader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('ff_loader_shown');
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    if (reducedMotion) {
      const timer = setTimeout(() => {
        sessionStorage.setItem('ff_loader_shown', '1');
        setVisible(false);
        onComplete?.();
      }, 300);
      return () => clearTimeout(timer);
    }

    const start = performance.now();
    const duration = 1150;
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('ff_loader_shown', '1');
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F4F1E9] text-[#252A25]"
          aria-label="Loading FIELD & FOREST"
        >
          {/* Subtle timber-grain texture overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #B39A78 0px, #B39A78 1px, transparent 1px, transparent 14px)',
            }}
          />
          <div className="relative z-10 flex flex-col items-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-serif text-2xl sm:text-3xl tracking-[0.14em] uppercase text-[#252A25]"
            >
              FIELD &amp; FOREST
            </motion.div>

            <div className="mt-5 w-48 sm:w-64 h-[1px] bg-[#E5DED0] overflow-hidden">
              <div
                className="h-full bg-[#35483B] transition-all duration-75 ease-out"
                style={{ width: `${reducedMotion ? 100 : progress}%` }}
              />
            </div>

            <div className="mt-3 text-[11px] font-medium tracking-[0.2em] text-[#77786F] tabular-nums">
              {reducedMotion ? '100%' : `${progress}%`}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
