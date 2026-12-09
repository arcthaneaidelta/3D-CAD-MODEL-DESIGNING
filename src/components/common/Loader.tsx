import React, { useEffect, useState } from 'react';

const LOADER_KEY = 'sheffield_loader_seen_v1';

export const Loader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(LOADER_KEY);
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(12);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t1 = window.setTimeout(() => setProgress(58), 260);
    const t2 = window.setTimeout(() => setProgress(92), 780);
    const t3 = window.setTimeout(() => {
      setProgress(100);
      setExiting(true);
    }, 1250);
    const t4 = window.setTimeout(() => {
      try {
        sessionStorage.setItem(LOADER_KEY, '1');
      } catch {
        // ignore
      }
      setVisible(false);
    }, 1750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading Sheffield Design Associates"
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between bg-porcelain px-6 py-12 transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 -translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="w-full max-w-md h-px bg-limestone overflow-hidden">
        <div className="h-full w-full bg-bronze/60 animate-line-expand" />
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="overflow-hidden">
          <p className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-[0.22em] text-charcoal animate-mask-reveal">
            SHEFFIELD
          </p>
        </div>
        <p
          className="mt-3 font-sans text-[11px] sm:text-xs uppercase tracking-[0.34em] text-stone animate-fade-up"
          style={{ animationDelay: '220ms' }}
        >
          DESIGN ASSOCIATES
        </p>

        <div className="mt-10 w-48 sm:w-56 h-[1.5px] bg-limestone overflow-hidden">
          <div
            className="h-full bg-olive transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-stone/80 text-center">
        EXTRAORDINARY ORIGINAL ART. EXCEPTIONAL CRAFTSMANSHIP.
      </p>
    </div>
  );
};
